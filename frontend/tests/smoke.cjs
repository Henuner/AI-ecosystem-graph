const {chromium}=require('../../data/cache/browser-test/node_modules/playwright-core');
const {spawn}=require('node:child_process');
const path=require('node:path');
const assert=require('node:assert/strict');
const root=process.cwd();
const url='http://127.0.0.1:18471';
const server=spawn(path.join(root,'.venv','Scripts','python.exe'),['-m','uvicorn','backend.aieco.app:app','--host','127.0.0.1','--port','18471','--log-level','warning'],{windowsHide:true,stdio:'inherit'});
(async()=>{
 let browser;
 try{
  for(let i=0;i<70;i++){
   if(server.exitCode!==null)throw Error('server failed');
   try{if((await fetch(url+'/api/snapshot')).ok)break}catch{}
   await new Promise(resolve=>setTimeout(resolve,400));
  }
  browser=await chromium.launch({channel:'msedge',headless:true});
  const p=await browser.newPage({viewport:{width:1440,height:920},acceptDownloads:true});
  p.setDefaultTimeout(20000);
  const errors=[];
  p.on('pageerror',e=>errors.push(p.url()+' '+(e.stack||e.message)));
  p.on('response',r=>{if(r.status()>=400)errors.push(r.url()+r.status())});
  const shot=async(name)=>{await p.waitForTimeout(900);await p.screenshot({path:path.join(root,'data/cache/browser-test',name+'.png')});assert(await p.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth),name+' overflow');console.log(name,'ok');};
  const filterTrigger=p.getByRole('button',{name:/筛选与示例/});
  const filterPanel=p.getByRole('region',{name:'图谱筛选条件'});
  const openFilters=async()=>{
   const graph=p.locator('.graph-card');
   const before=await graph.boundingBox();
   await filterTrigger.click();
   await filterPanel.getByLabel('按任务筛选').waitFor();
   await filterPanel.evaluate(el=>Promise.all(el.getAnimations().map(a=>a.finished)));
   assert.equal(await filterTrigger.getAttribute('aria-expanded'),'true');
   assert.deepEqual(await graph.boundingBox(),before,'The filter panel must not move the graph');
   const aligned=await filterPanel.evaluate(el=>{
    const box=el.getBoundingClientRect();
    const groups=[...el.querySelectorAll('.filter-kinds,.filter-roles,.filter-selects,.filter-examples summary')];
    const edges=groups.map(group=>group.getBoundingClientRect());
    return box.left>=0&&box.right<=innerWidth+1&&box.top>=0&&box.bottom<=innerHeight+1
     &&el.scrollWidth<=el.clientWidth+1&&edges.length===4
     &&edges.every(rect=>rect.left===edges[0].left&&rect.right===edges[0].right);
   });
   assert(aligned,'Filter rows should align inside the viewport');
  };
  if(!process.argv.includes('--course-only')&&!process.argv.includes('--impact-only')){
   const checkLabels=async()=>{
    await p.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
    const result=await p.locator('.cy-host').evaluate(el=>{
     const cy=el._cyreg.cy;
     const occupied=cy.nodes().map(n=>({id:n.id(),box:n.boundingBox({includeOverlays:false})}));
     const overlaps=[],labels=[];
     for(const e of cy.edges()){
      if(!e.style('label'))continue;
      const b=e.boundingBox({includeEdges:false,includeOverlays:false,includeUnderlays:false});
      if(!b.w||!b.h)throw Error('Missing bounds for '+e.id());
      labels.push(e.style('label'));
      for(const {id,box} of occupied){
       if(b.x1<box.x2&&b.x2>box.x1&&b.y1<box.y2&&b.y2>box.y1)overlaps.push([e.id(),id]);
      }
      occupied.push({id:e.id(),box:b});
     }
     return {overlaps,labels};
    });
    assert(result.labels.length,'Expected visible relation text');
    assert.deepEqual(result.overlaps,[],'Edge label collisions: '+JSON.stringify(result.overlaps));
   };
   await p.goto(url+'/?view=all&selected=none');
   await p.locator('.cy-host canvas').first().waitFor();
   // These two short edges sit just below the unilm repository name.
   const host=p.locator('.cy-host');
   for(const id of ['candidate-029dccb50797','candidate-4ab7ea379581']){
    const [x,y]=await host.evaluate((el,id)=>{
     const edge=el._cyreg.cy.getElementById('link-'+id),r=el.getBoundingClientRect();
     const pt=edge.renderedMidpoint(),a=edge.source().renderedPosition();
     return [r.x+pt.x*.55+a.x*.45,r.y+pt.y*.55+a.y*.45];
    },id);
    await p.mouse.move(x,y);
    await p.waitForFunction(id=>document.querySelector('.cy-host')._cyreg.cy.getElementById('link-'+id).hasClass('hovered'),id,{timeout:2000});
    await checkLabels();
   }
   await shot('edge-label-unilm');
   await p.mouse.down();await p.mouse.up();
   await p.locator('.evidence-content').waitFor();
   await p.getByLabel('放大图谱').click();
   await checkLabels();
   const [x,y]=await host.evaluate(el=>{
    const r=el.getBoundingClientRect(),pt=el._cyreg.cy.getElementById('repository-198350484').renderedPosition();
    return [r.x+pt.x,r.y+pt.y];
   });
   await p.mouse.move(x,y);await p.mouse.down();
   await p.mouse.move(x-22,y+8,{steps:5});await p.mouse.up();await p.mouse.move(0,0);
   await checkLabels();
   await shot('edge-label-selected');
   console.log('relationship label clearance ok');
   const checkTooltip=async(id,dragTo)=>{
    const host=p.locator('.cy-host'),tip=p.locator('.graph-tooltip');
    await p.waitForFunction(id=>document.querySelector('.cy-host')?._cyreg?.cy?.getElementById(id).length,id);
    const point=()=>host.evaluate((el,id)=>{
     const r=el.getBoundingClientRect(),pt=el._cyreg.cy.getElementById(id).renderedPosition();
     return [r.left+pt.x,r.top+pt.y];
    },id);
    if(dragTo){
     const box=await host.boundingBox();
     await p.mouse.move(...await point());await p.mouse.down();
     await p.mouse.move(box.x+box.width*dragTo[0],box.y+box.height*dragTo[1],{steps:6});
     await p.mouse.up();
    }
    await p.mouse.move(0,0);
    await p.mouse.move(...await point());
    await tip.locator('.tip-kind.repository').waitFor({timeout:3000});
    const {gap,inBounds}=await host.evaluate((el,id)=>{
     const r=el.getBoundingClientRect(),t=el.parentElement.querySelector('.graph-tooltip').getBoundingClientRect();
     const n=el._cyreg.cy.getElementById(id).renderedBoundingBox({includeOverlays:false});
     return {gap:Math.max(t.left-r.left-n.x2,r.left+n.x1-t.right,t.top-r.top-n.y2,r.top+n.y1-t.bottom),
      inBounds:t.left>=r.left&&t.top>=r.top&&t.right<=r.right&&t.bottom<=r.bottom};
    },id);
    assert(gap>=6,'Tooltip clearance for '+id+' was '+gap+'px');
    assert(inBounds,'Tooltip clipped at canvas boundary');
    if(dragTo?.[0]===.07)await shot('graph-hover-corner');
    await p.mouse.move(0,0);await tip.waitFor({state:'detached',timeout:3000});
   };
   await p.goto(url+'/?center=model-bge-m3');
   await checkTooltip('repository-762142560');
   await checkTooltip('repository-673596675');
   await checkLabels();
   await p.goto(url+'/?view=all&selected=none');
   await p.locator('.cy-host canvas').first().waitFor();
   await p.getByLabel('放大图谱').click();
   await checkTooltip('repository-155220641',[.07,.1]);
   await checkTooltip('repository-155220641',[.93,.9]);
   await p.setViewportSize({width:390,height:844});
   await p.goto(url+'/?center=model-bge-m3');
   await checkTooltip('repository-762142560');
   await p.setViewportSize({width:1440,height:920});
   console.log('graph hover clearance ok');
   const themeToggle=p.locator('.theme-toggle');
   const layout=()=>p.locator('.app-header,.main-nav,.theme-toggle,.kpi-card,.scatter-panel,.rank-panel,.graph-card,.inspector-card').evaluateAll(nodes=>
    nodes.map(el=>{const {x,y,width,height}=el.getBoundingClientRect();return [el.className,x,y,width,height]}));
   const switchTheme=async target=>{
    const before=await layout();
    // Locator.click() auto-scrolls even a sticky header. Click its visible center.
    const box=await themeToggle.boundingBox();
    assert(box&&box.y>=0&&box.y+box.height<=p.viewportSize().height);
    await p.mouse.click(box.x+box.width/2,box.y+box.height/2);
    await p.waitForFunction(mode=>getComputedStyle(document.documentElement).colorScheme===mode,target);
    await p.waitForFunction(()=>!document.documentElement.matches('.theme-transition,.theme-fallback'));
    assert.equal(await p.evaluate(()=>localStorage.getItem('atlas-theme')),target);
    assert.match(await themeToggle.getAttribute('aria-label'),target==='dark'?/浅色模式/:/深色模式/);
    assert.deepEqual(await layout(),before,'Changing the theme must not move the controls or content');
   };
   await p.goto(url+'/analysis');
   await p.locator('.analysis-table td').first().waitFor();
   assert.equal(await p.evaluate(()=>getComputedStyle(document.documentElement).colorScheme),'light');
   await p.getByLabel('筛选代码仓库').fill('vllm');
   await switchTheme('dark');
   assert.equal(await p.getByLabel('筛选代码仓库').inputValue(),'vllm');
   // Two presses during a fade must leave the original palette active.
   const toggleBox=await themeToggle.boundingBox();
   await p.mouse.dblclick(toggleBox.x+toggleBox.width/2,toggleBox.y+toggleBox.height/2,{delay:60});
   await p.waitForFunction(()=>!document.documentElement.matches('.theme-transition,.theme-fallback'));
   assert.equal(await p.evaluate(()=>getComputedStyle(document.documentElement).colorScheme),'dark');
   await p.locator('.scale-toggle input').click();
   await shot('analysis-night');
   await p.reload();
   await p.locator('.scatter-panel canvas').waitFor();
   assert.equal(await p.evaluate(()=>getComputedStyle(document.documentElement).colorScheme),'dark');
   assert.ok(await p.locator('.scale-toggle input').isChecked());
   await p.setViewportSize({width:390,height:844});await shot('analysis-night-mobile');
   await switchTheme('light');
   await switchTheme('dark');
   await p.setViewportSize({width:1440,height:920});
   await p.goto(url+'/?center=model-bge-m3');
   const selectNeighbor=async name=>p.locator('.neighbor-name').filter({hasText:name}).first().click();
   const waitForView=async (center,count)=>{
    await p.locator('.graph-card[aria-busy=false] .graph-view-title h2').filter({hasText:center}).waitFor();
    if(count)await p.getByRole('img',{name:new RegExp('包含 '+count+' 个资源')}).waitFor();
   };
   const expand=()=>p.getByRole('button',{name:'展开关联邻居（二跳）',exact:true}).click();
   const focus=()=>p.getByRole('button',{name:'设为中心',exact:true}).click();
   const collapse=()=>p.getByRole('button',{name:'收起此分支',exact:true}).click();
   const undo=p.locator('.graph-back');
   await waitForView('BAAI/bge-m3',10);
   await selectNeighbor('FlagEmbedding');await expand();
   await waitForView('BAAI/bge-m3',18);
   await p.getByLabel('放大图谱').click();
   const zoom=await p.locator('.zoom-level').innerText();
   await shot('graph-night');
   await switchTheme('light');
   await shot('graph-expanded');
   await waitForView('BAAI/bge-m3',18);
   assert.equal(await p.locator('.zoom-level').innerText(),zoom);
   await focus();
   await waitForView('FlagEmbedding',11);
   await shot('graph-recenter');
   await p.locator('.inspector-back').click();
   await waitForView('BAAI/bge-m3',18);
   await p.waitForFunction(v=>document.querySelector('.zoom-level')?.textContent===v,zoom);
   await collapse();await waitForView('BAAI/bge-m3',10);
   assert.equal(await undo.count(),0);
   await p.goForward();await waitForView('BAAI/bge-m3',18);
   await p.reload();await waitForView('BAAI/bge-m3',18);
   await selectNeighbor('BAAI/bge-m3');
   await selectNeighbor('RetroMAE');await expand();
   await p.getByText('全部收起 (2)',{exact:true}).waitFor();
   await selectNeighbor('BAAI/bge-m3');
   await selectNeighbor('FlagEmbedding');await collapse();
   await p.getByText('全部收起 (1)',{exact:true}).waitFor();
   await undo.click();await p.getByText('全部收起 (2)',{exact:true}).waitFor();
   await p.locator('.expand-reset-pill').click();await waitForView('BAAI/bge-m3',10);
   await p.goto(url+'/?center=model-bge-m3&pending=1');
   await selectNeighbor('FlagEmbedding');await focus();await waitForView('FlagEmbedding');
   await p.locator('.inspector-card .inspector-heading button').first().click();
   await undo.click();await waitForView('BAAI/bge-m3');
   assert(await p.getByLabel('显示待复核').isChecked());
   await p.setViewportSize({width:390,height:844});
   await p.goto(url+'/?center=model-bge-m3');
   await selectNeighbor('FlagEmbedding');await expand();await waitForView('BAAI/bge-m3',18);
   await shot('graph-expanded-small');
   await focus();await waitForView('FlagEmbedding',11);await shot('graph-recenter-small');
   await undo.click();await waitForView('BAAI/bge-m3',18);
   await undo.click();await waitForView('BAAI/bge-m3',10);
   await p.setViewportSize({width:1440,height:920});
   console.log('graph history ok');
   // Click the real canvas. The list controls don't exercise tap vs. double-tap.
   const graphState=()=>p.locator('.cy-host').evaluate(host=>{
    const cy=host._cyreg.cy,rect=host.getBoundingClientRect();
    const points=Object.fromEntries(cy.nodes().map(node=>{
     const pt=node.renderedPosition();
     return [node.id(),[rect.left+pt.x,rect.top+pt.y]];
    }));
    return {points,zoom:cy.zoom(),pan:cy.pan(),url:location.search,scroll:scrollY,inspector:!!document.querySelector('.inspector-card')};
   });
   const assertStable=(before,after)=>{
    for(const [id,point] of Object.entries(before.points))assert.deepEqual(after.points[id],point,'Moved '+id);
    for(const key of ['zoom','pan','scroll','inspector'])assert.deepEqual(after[key],before[key],key+' changed on double click');
   };
   const assertNode=async id=>{
    await p.waitForURL(u=>u.searchParams.get('selected')===id&&!u.searchParams.has('relation'),{timeout:4000})
     .catch(()=>assert.fail('Expected '+id+' but selection was '+p.url()));
    const selected=await p.locator('.cy-host').evaluate(host=>{
     const cy=host._cyreg.cy,active=cy.nodes('.active');
     return {ids:active.map(n=>n.id()),selectedEdges:cy.edges('.selected-edge').length,
      stray:cy.elements().not('.dim').difference(active.closedNeighborhood()).length};
    });
    assert.deepEqual(selected,{ids:[id],selectedEdges:0,stray:0});
    const heading=await p.locator('.graph-view-title h2').getAttribute('title');
    if(await p.locator('.inspector-card').count()){
     assert.equal(await p.locator('.inspector-card .entity-title').innerText(),heading);
     assert.equal(await p.locator('.inspector-card .node-actions a.primary').getAttribute('href'),'/entities/'+id);
    }
   };
   const toggleBranch=async(id,drag=false)=>{
    await p.waitForFunction(()=>document.querySelector('.cy-host')?._cyreg?.cy?.nodes().length);
    if(drag){
     const [x,y]=(await graphState()).points[id];
     await p.mouse.move(x,y);await p.mouse.down();
     await p.mouse.move(x-43,y-30,{steps:6});await p.mouse.up();
     assert(Math.abs((await graphState()).points[id][0]-x)>30,'Test node should be dragged');
    }
    const before=await graphState(),at=before.points[id];
    await p.mouse.dblclick(...at,{delay:75});
    await p.getByText('全部收起 (1)',{exact:true}).waitFor();
    await p.waitForTimeout(350);
    const after=await graphState();
    assert(Object.keys(after.points).length>Object.keys(before.points).length,'Double click should add nodes');
    assertStable(before,after);await assertNode(id);
    await p.mouse.dblclick(...at,{delay:60});
    await p.locator('.expand-reset-pill').waitFor({state:'detached'});
    await p.waitForTimeout(350);
    const collapsed=await graphState();
    assert.deepEqual(collapsed.points,before.points,'Double click again should collapse in place');
    assertStable(before,collapsed);await assertNode(id);
    return at;
   };
   const flag='repository-673596675';
   await p.goto(url+'/?center=model-bge-m3&selected=none');
   await waitForView('BAAI/bge-m3',10);
   await p.getByLabel('放大图谱').click();
   const target=await toggleBranch(flag,true);
   await p.mouse.click(...target);
   await p.locator('.inspector-card').waitFor();
   assert.equal(new URL(p.url()).searchParams.get('selected'),flag);
   await p.goto(url+'/?view=all&selected=none');
   await toggleBranch('repository-155220641');
   await p.setViewportSize({width:390,height:844});
   await p.goto(url+'/?center=model-bge-m3');
   await waitForView('BAAI/bge-m3',10);
   await toggleBranch(flag);
   console.log('graph double click and viewport stability ok');
   const clickNode=async(id,double=false)=>{
    const pt=(await graphState()).points[id];
    assert(pt,'Expected '+id+' in graph');
    if(double)await p.mouse.dblclick(...pt,{delay:60});
    else await p.mouse.click(...pt);
    await assertNode(id);
   };
   await clickNode('repository-191751505',true);
   assert.equal(await p.locator('.expand-reset-pill').count(),0);
   await p.setViewportSize({width:1428,height:765});
   const relation='candidate-86abe470ed99';
   await p.goto(url+'/?view=all&relation='+relation);
   await p.locator('.evidence-content').waitFor();
   const diffusers='repository-498011141',unsloth='repository-725205304';
   await clickNode(diffusers,true);await p.getByText('全部收起 (1)',{exact:true}).waitFor();
   await clickNode(unsloth,true);await p.getByText('全部收起 (2)',{exact:true}).waitFor();
   await p.getByLabel('缩小图谱').click();
   if(process.argv.includes('--all-nodes')){
    const original=await graphState();
    const ids=Object.keys(original.points);
    for(const id of ids){
     await p.mouse.click(...original.points[id]);
     await assertNode(id);
    }
    assertStable(original,await graphState());
    console.log('Verified '+ids.length+' individual selections at '+Math.round(original.zoom*100)+'%');
   }
   const beit='model-692ec9a54e93f64f';
   await clickNode(beit);
   await p.getByRole('button',{name:'查看与 microsoft/unilm 的关联证据'}).click();
   await p.locator('.evidence-content').waitFor();
   assert.equal(new URL(p.url()).searchParams.get('relation'),relation);
   assert.deepEqual(await p.locator('.cy-host').evaluate(host=>{
    const cy=host._cyreg.cy;
    return [cy.nodes().not('.dim').map(n=>n.id()).sort(),cy.edges().not('.dim').length];
   }),[[beit,'repository-198350484'],1]);
   await checkLabels();
   await shot('graph-selected-edge');
   await p.locator('.inspector-heading button').first().click();await assertNode(beit);
   await clickNode('repository-168799526',true);
   await p.locator('.panel-section-title').filter({hasText:'99 / 107'}).waitFor();
   await shot('graph-selected-hub');
   await p.setViewportSize({width:1440,height:920});
   console.log('graph selection and evidence focus ok');
  }
  if(!process.argv.includes('--graph-only')){
  if(!process.argv.includes('--impact-only')){
  if(!process.argv.includes('--studio-only')){
  await p.goto(url);await p.getByText('BAAI/bge-m3',{exact:true}).first().waitFor();
  await p.locator('canvas').first().waitFor();await shot('home');
  for(const title of ['导出当前子图数据','导出高清子图']){
    const [file]=await Promise.all([p.waitForEvent('download'),p.getByTitle(title).click()]);
    assert.equal(await file.failure(),null);console.log(file.suggestedFilename());
  }
  const pathButton=p.getByRole('button',{name:'查找路径'});
  const pathPanel=p.getByRole('region',{name:'路径查询'});
  const lastNode=pathPanel.getByRole('combobox',{name:'终点'});
  const firstStep=pathPanel.locator('.path-step button').first();
  const graphBeforePath=await p.locator('.graph-card').boundingBox();
  await openFilters();
  const filterBox=await filterPanel.boundingBox();
  await pathButton.click();
  await filterPanel.waitFor({state:'hidden'});
  await pathPanel.evaluate(el=>Promise.all(el.getAnimations().map(a=>a.finished)));
  const pathBox=await pathPanel.boundingBox();
  for(const key of ['x','y','width'])assert.equal(pathBox[key],filterBox[key]);
  await pathPanel.getByRole('button',{name:/重新选择起点.*BAAI/}).waitFor();
  await lastNode.click();
  await pathPanel.getByText('当前图谱中的资源').waitFor();
  await lastNode.press('Escape');
  assert(await pathPanel.isVisible());
  await lastNode.fill('Shitao/bge-m3-data');
  await pathPanel.getByRole('option',{name:/Shitao\/bge-m3-data/}).click();
  await firstStep.waitFor();
  assert.deepEqual(await p.locator('.graph-card').boundingBox(),graphBeforePath);
  await shot('path');
  await firstStep.click();
  await pathPanel.locator('.path-proof .evidence-method').first().waitFor();
  await pathPanel.getByRole('button',{name:'返回路径'}).click();
  await firstStep.waitFor();
  const [pathFile]=await Promise.all([p.waitForEvent('download'),pathPanel.getByText('导出路径').click()]);
  assert.equal(pathFile.suggestedFilename(),'atlas-path.json');
  assert.deepEqual(JSON.parse(require('node:fs').readFileSync(await pathFile.path(),'utf8')).nodes.map(n=>n.external_id),['BAAI/bge-m3','Shitao/bge-m3-data']);
  await pathPanel.getByLabel('交换起终点').click();
  await pathPanel.locator('.path-step a').first().filter({hasText:'Shitao/bge-m3-data'}).waitFor();
  await filterTrigger.click();
  await pathPanel.waitFor({state:'hidden'});
  await pathButton.click();
  await firstStep.waitFor();
  await pathPanel.getByText('重置',{exact:true}).click();
  await lastNode.waitFor();
  await p.keyboard.press('Escape');
  await pathPanel.waitFor({state:'hidden'});
  assert(await pathButton.evaluate(el=>el===document.activeElement));
  await p.getByText('资源目录',{exact:true}).first().click();
  await p.locator('tbody tr').first().waitFor();await shot('catalog');
  const catalogTask=p.getByLabel('按任务筛选');
  await catalogTask.fill('Text Generation');
  await catalogTask.press('Enter');
  await p.waitForURL(u=>u.searchParams.get('task')==='text-generation');
  await p.getByLabel('清除任务筛选').waitFor();
  assert.equal(await catalogTask.inputValue(),'文本生成');
  await p.getByLabel('清除任务筛选').click();
  const catalogPublisher=p.getByLabel('按发布者筛选');
  await catalogPublisher.click();
  const initials=p.getByRole('group',{name:'按发布者首字母定位'});
  await initials.getByRole('button',{name:'数字及其他字符'}).click();
  const names=p.getByRole('listbox',{name:'发布者选项'}).getByRole('option');
  assert((await names.allTextContents()).every(n=>!(/^[a-z]/i.test(n))));
  await initials.getByRole('button',{name:'全部首字母'}).click();
  await names.filter({hasText:'全部发布者'}).waitFor();
  await initials.getByRole('button',{name:'Q 开头'}).click();
  assert((await names.count())>0);
  assert((await names.allTextContents()).every(n=>/^q/i.test(n)));
  assert(!new URL(p.url()).searchParams.has('namespace'));
  await catalogPublisher.fill('baai');
  await catalogPublisher.press('Enter');
  await p.waitForURL(u=>u.searchParams.get('namespace')==='BAAI'&&!u.searchParams.has('task'));
  await p.locator('.directory[aria-busy=false] tbody').getByText(/BAAI\//).first().waitFor();
  await catalogTask.click();
  await p.getByRole('option',{name:/sentence-similarity/}).waitFor();
  assert.equal(await p.getByRole('option',{name:/text-generation/}).count(),0);
  await catalogTask.press('Escape');
  await p.locator('.directory-tabs').getByRole('button',{name:/代码仓库/}).click();
  await p.waitForURL(u=>u.searchParams.get('kind')==='repository');
  await catalogTask.waitFor({state:'hidden'});
  await catalogPublisher.fill('huggingface');
  await p.getByRole('option',{name:'huggingface',exact:true}).waitFor();
  await catalogPublisher.press('Escape');
  // The main navigation remembers the last directory tab for the rest of this session.
  await p.locator('.directory-tabs').getByRole('button',{name:/模型/}).click();
  await p.locator('.directory[aria-busy=false] .facet-task input').waitFor();
  await p.goto(url+'/entities/model-bge-m3');await p.locator('tbody tr').first().waitFor();
  const pendingToggle=p.getByLabel('显示待复核');
  await pendingToggle.click();
  await p.waitForURL(url=>url.searchParams.get('pending')==='1');
  await p.getByText('待复核',{exact:true}).first().waitFor();
  assert(await pendingToggle.isChecked());
  await shot('detail');
  await p.goto(url+'/analysis');await p.locator('tbody tr').first().waitFor();await shot('analysis');
  if(!process.argv.includes('--course-only')){
   await p.goto(url+'/research');await p.locator('.lab-page tbody tr').first().waitFor();await shot('research');
   await p.getByText('生态与维护',{exact:true}).click();
   await p.locator('.lab-page tbody tr').first().waitFor();await shot('network');
   await p.getByText('审核与模型评测',{exact:true}).click();await p.getByText('全样本调用模型',{exact:true}).waitFor();await shot('comparison');
   if(await p.getByLabel('消融分组').count()){
    assert.equal(await p.getByText(/GPT/).count(),0);
    if(await p.getByRole('option',{name:/AI 辅助复核/}).count()){
     const source=p.getByLabel('评分依据');
     await source.selectOption('ai');
     await p.getByRole('heading',{name:/Flash 与规则的准确率差为 \+30\.00/}).waitFor();
     if(await source.locator('option[value=all]').textContent().then(t=>t.includes('冻结初标'))){
      await source.selectOption('all');
      await p.getByRole('heading',{name:/Flash 与规则的准确率差为 \+25\.71/}).waitFor();
      await source.selectOption('ai');
     }
    }
    await p.getByLabel('消融分组').selectOption('fusion');
    await p.getByRole('button',{name:'证据融合 · Flash',exact:true}).click();
    await p.getByRole('heading',{name:'证据融合 · Flash · 各类别 F1'}).waitFor();
    await p.getByLabel('消融分组').selectOption('all');
    await shot('ds-all');
    await p.setViewportSize({width:390,height:844});await shot('ds-mobile');
    await p.setViewportSize({width:1440,height:920});
    const review=await browser.newPage({viewport:{width:1440,height:920},acceptDownloads:true});
    review.on('pageerror',e=>errors.push(e.message));
    await review.goto(url+'/api/review140');
    await review.locator('#card').waitFor();
    assert.equal(await review.locator('.item').count(),52);
    await review.screenshot({path:path.join(root,'data/cache/browser-test/review140.png')});
    if(await review.locator('option[value=flagged]').count()){
     await review.goto(url+'/api/review140?filter=changed');
     assert.equal(await review.locator('.item').count(),23);
     assert.equal(await review.locator('#choices button[aria-pressed=true]').count(),0);
     assert.equal(await review.locator('#aiWhy').isVisible(),false);
     await review.selectOption('#filter','flagged');
     assert.equal(await review.locator('.item').count(),34);
     await review.selectOption('#filter','priority');
    }
    assert(await review.locator('#export').isDisabled());
    await review.locator('#filter').blur();
    await review.keyboard.press('1');
    assert(await review.locator('#save').evaluate(el=>el===document.activeElement));
    await review.fill('#notes','模拟复核');
    await review.click('#save');
    await review.reload();
    assert.equal(await review.locator('#number').textContent(),'1 / 52');
    const [dl]=await Promise.all([review.waitForEvent('download'),review.click('#export')]);
    const file=await dl.path();
    const data=JSON.parse(require('node:fs').readFileSync(file,'utf8'));
    assert.equal(data.decisions.length,1);
    assert.equal(data.source,'human');
    await review.goto(require('node:url').pathToFileURL(path.join(root,'data/review/独立样本复核.html')).href);
    await review.locator('#file').setInputFiles(file);
    await review.getByText('1 / 52',{exact:true}).waitFor();
    await review.selectOption('#filter','spot');
    assert.equal(await review.locator('.item').count(),20);
    await review.setViewportSize({width:390,height:844});
    assert(await review.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth));
    await review.close();
   }
   await p.getByText('隐式关联',{exact:true}).click();
   await p.setViewportSize({width:390,height:844});await shot('research-mobile');
  }
  await p.setViewportSize({width:390,height:844});await p.goto(url);
  await p.locator('canvas').first().waitFor();await shot('mobile');
  const mobileGraph=await p.locator('.graph-card').boundingBox();
  await p.getByRole('button',{name:'查找路径'}).click();
  const mobilePath=p.getByRole('region',{name:'路径查询'});
  await mobilePath.evaluate(el=>Promise.all(el.getAnimations().map(a=>a.finished)));
  await mobilePath.getByRole('combobox',{name:'终点'}).click();
  await mobilePath.getByText('当前图谱中的资源').waitFor();
  await shot('path-mobile');
  assert.deepEqual(await p.locator('.graph-card').boundingBox(),mobileGraph);
  await mobilePath.getByText('完成').click();
  await mobilePath.waitFor({state:'hidden'});
  await p.getByRole('button',{name:'查找路径'}).click();
  await mobilePath.waitFor();
  await p.locator('.app-header').click({position:{x:3,y:3}});
  await mobilePath.waitFor({state:'hidden'});
  await openFilters();await shot('filters-mobile');
  await filterPanel.getByLabel('关闭筛选面板').click();
  await filterPanel.waitFor({state:'hidden'});
  assert(await filterTrigger.evaluate(el=>el===document.activeElement));
  }
  if(!process.argv.includes('--course-only')){
  // Workbench, keyboard navigation, filters, proof and export.
  await p.setViewportSize({width:1440,height:920});
  await p.goto(url+'/');
  await p.locator('.inspector-card .entity-title').waitFor();
  await p.keyboard.press('/');
  assert(await p.locator('#explorer-search').evaluate(el=>el===document.activeElement));
  await p.locator('#explorer-search').fill('huggingface/transformers');
  await p.locator('#explorer-search-options button').first().waitFor();
  await p.keyboard.press('ArrowDown');await p.keyboard.press('ArrowUp');await p.keyboard.press('Enter');
  await p.locator('.entity-title').filter({hasText:'huggingface/transformers'}).waitFor({timeout:10000});
  await p.locator('.graph-card[aria-busy=false]').waitFor();
  await shot('hub');
  await p.getByLabel('放大图谱').click({clickCount:2});await shot('zoom');
  await p.setViewportSize({width:390,height:844});await shot('hub-small');
  await p.setViewportSize({width:1440,height:920});
  await p.getByText('全局概览',{exact:true}).click();
  await p.getByText('核心生态图谱',{exact:true}).waitFor();
  await p.locator('.graph-card[aria-busy=false]').waitFor();await shot('backbone');
  const sharedButton=p.getByRole('button',{name:/共享资源/});
  const overviewSize=p.getByRole('group',{name:'初始节点上限'});
  for(const count of [56,32,88,56]){
   await overviewSize.getByRole('button',{name:String(count)}).click();
   await p.getByRole('img',{name:new RegExp('包含 '+count+' 个资源')}).waitFor();
   await p.locator('.graph-card[aria-busy=false] canvas').first().waitFor();
   const [exportFile]=await Promise.all([p.waitForEvent('download'),p.getByTitle('导出当前子图数据').click()]);
   const data=JSON.parse(require('node:fs').readFileSync(await exportFile.path(),'utf8'));
   assert.equal(data.nodes.length,count);
   const repos=new Set(data.nodes.filter(n=>n.kind==='repository').map(n=>n.id));
   const shared=data.nodes.filter(n=>new Set(data.edges.filter(r=>r.source_id===n.id&&repos.has(r.target_id)).map(r=>r.target_id)).size>=2);
   assert.equal(Number(await sharedButton.locator('b').textContent()),shared.length);
  }
  await sharedButton.click();
  assert.equal(await sharedButton.getAttribute('aria-pressed'),'true');
  await sharedButton.click();
  assert.equal(await sharedButton.getAttribute('aria-pressed'),'false');
  await p.getByText('局部图谱',{exact:true}).click();
  await p.locator('.inspector-card .entity-title').waitFor();
  await openFilters();await shot('filters');
  await p.keyboard.press('Escape');
  await filterPanel.waitFor({state:'hidden'});
  assert(await filterTrigger.evaluate(el=>el===document.activeElement));
  await openFilters();
  await p.locator('.graph-view-title h2').click();
  await filterPanel.waitFor({state:'hidden'});
  await openFilters();
  await filterPanel.locator('.filter-examples summary').click();
  await filterPanel.getByRole('button',{name:'BAAI/bge-m3'}).click();
  await filterPanel.waitFor({state:'hidden'});
  await p.locator('.graph-card[aria-busy=false] .graph-view-title h2').filter({hasText:'BAAI/bge-m3'}).waitFor();
  await openFilters();
  const taskFilter=filterPanel.getByLabel('按任务筛选');
  const publisherFilter=filterPanel.getByLabel('按发布者筛选');
  await taskFilter.fill('语义');
  await filterPanel.getByRole('option',{name:/sentence-similarity/}).waitFor();
  assert(!new URL(p.url()).searchParams.has('task'));
  await taskFilter.press('Enter');
  await p.waitForURL(u=>u.searchParams.get('task')==='sentence-similarity');
  await filterPanel.getByLabel('清除任务筛选').waitFor();
  assert.equal(await taskFilter.inputValue(),'语义相似度');
  await publisherFilter.click();
  const graphIndex=filterPanel.getByRole('group',{name:'按发布者首字母定位'});
  await graphIndex.getByRole('button',{name:'B 开头'}).click();
  await filterPanel.getByRole('option',{name:/^BAAI/}).first().waitFor();
  assert((await filterPanel.getByRole('option').allTextContents()).every(n=>/^b/i.test(n)));
  assert(!new URL(p.url()).searchParams.has('namespace'));
  await publisherFilter.fill('nothing-matches-this-publisher');
  await filterPanel.getByText(/没有匹配的发布者/).waitFor();
  await publisherFilter.press('Escape');
  assert(await filterPanel.isVisible());
  assert.equal(await publisherFilter.getAttribute('aria-expanded'),'false');
  await publisherFilter.fill('bAai');
  await filterPanel.getByRole('option',{name:/^BAAI\b/}).first().click();
  await p.waitForURL(u=>u.searchParams.get('namespace')==='BAAI'&&u.searchParams.has('task'));
  await filterPanel.getByLabel('清除发布者筛选').click();
  await p.waitForURL(u=>!u.searchParams.has('namespace')&&u.searchParams.has('task'));
  await filterPanel.getByRole('button',{name:'完成'}).click();
  await p.getByLabel('移除任务条件').click();
  await p.waitForURL(u=>!u.searchParams.has('task'));
  await p.locator('.graph-card[aria-busy=false] canvas').first().waitFor();
  await openFilters();
  await publisherFilter.fill('Qwen');
  await publisherFilter.press('Enter');
  await filterPanel.getByRole('button',{name:'全局查找'}).click();
  await p.waitForURL(u=>u.searchParams.get('view')==='all'&&u.searchParams.get('namespace')==='Qwen');
  await p.locator('.graph-card[aria-busy=false] canvas').first().waitFor();
  await p.getByLabel('移除发布者条件').click();
  await p.waitForURL(u=>!u.searchParams.has('namespace'));
  await p.goto(url+'/?center=model-bge-m3');
  await p.locator('.graph-card[aria-busy=false] canvas').first().waitFor();
  await openFilters();
  const toggles=filterPanel.locator('.filter-kinds').getByRole('button');
  for(let i=0;i<3;i++)await toggles.nth(i).click();
  await p.getByText('重置筛选',{exact:true}).waitFor();
  await toggles.first().click();
  await p.locator('.graph-card[aria-busy=false] canvas').first().waitFor();
  await p.getByText('重置',{exact:true}).click();
  await filterTrigger.click();
  await filterPanel.waitFor({state:'hidden'});
  await p.locator('.neighbor-meta button').first().click();
  await p.locator('.inspector-card .evidence-method').waitFor();await shot('evidence');
  await p.getByTitle('返回中心资源').click();
  await p.getByLabel('专注模式',{exact:true}).click();
  assert.equal(await p.locator('.inspector-card').count(),0);
  await p.keyboard.press('Escape');
  await p.locator('.inspector-card').waitFor();
  await p.getByRole('link',{name:'资源对比',exact:true}).click();
  const pickSide=name=>p.getByRole('button',{name,exact:true}).click();
  const picker=p.getByRole('dialog');
  const search=picker.getByLabel('搜索资源',{exact:true});
  const option=name=>picker.locator('.picker-results button').filter({hasText:name}).first();
  await p.locator('.choose-empty').first().waitFor();
  assert.equal(await p.locator('.choose-empty').count(),2);
  assert.equal(await p.getByRole('button',{name:/交换/}).count(),0);
  await shot('compare-start');
  await pickSide('选择资源 B');
  await picker.getByRole('button',{name:'数据集',exact:true}).click();
  await picker.locator('.picker-results .mini-kind.dataset').first().waitFor();
  await picker.getByRole('button',{name:'下一页'}).click();
  await picker.getByText(/^2 \/ /).waitFor();
  await picker.getByRole('button',{name:'代码仓库',exact:true}).click();
  await option('vllm-project/vllm').waitFor();
  await shot('compare-picker');
  await option('vllm-project/vllm').click();
  await p.locator('.compare-suggestions button').first().waitFor();
  assert.equal(new URL(p.url()).searchParams.get('b'),'repository-599547518');
  await pickSide('选择资源 A');
  await search.fill('vllm-project/vllm');
  await picker.getByText('已选为 B').waitFor();
  assert(await option('vllm-project/vllm').isDisabled());
  await search.fill('huggingface/transformers');
  await picker.getByText('huggingface/transformers',{exact:true}).waitFor();
  await search.press('Enter');
  await p.locator('.comparison-list tbody tr').first().waitFor();
  assert.equal(await p.locator('.comparison-list tbody tr').count(),3);
  await shot('compare');
  await p.locator('.edge-proof').first().click();
  await p.locator('dialog[open] .evidence-method').waitFor();await p.keyboard.press('Escape');
  await p.locator('.proof-dialog').waitFor({state:'detached'});
  const [file]=await Promise.all([p.waitForEvent('download'),p.getByText('导出全部对比',{exact:true}).click()]);
  const payload=JSON.parse(require('node:fs').readFileSync(await file.path(),'utf8'));
  assert.equal(payload.shared,3);assert.equal(payload.neighbors.length,74);
  assert.equal(payload.jaccard,3/74);
  const previous=p.url();
  await pickSide('更换资源 A');
  await search.fill('BAAI/bge-m3');
  await option('BAAI/bge-m3').waitFor();
  await p.keyboard.press('Escape');
  await picker.waitFor({state:'hidden'});
  assert.equal(p.url(),previous);
  await pickSide('更换资源 B');
  await search.fill('ggml-org/llama.cpp');
  await option('ggml-org/llama.cpp').click();
  await p.getByText('共同关联 2 个 · 合并去重 62 个').waitFor();
  assert.equal(new URL(p.url()).searchParams.get('a'),'repository-155220641');
  await pickSide('更换资源 A');
  await search.fill('vllm-project/vllm');
  await option('vllm-project/vllm').click();
  await p.getByText('共同关联 8 个 · 合并去重 59 个').waitFor();
  await p.getByText('清空重选',{exact:true}).click();
  await p.setViewportSize({width:390,height:844});
  await shot('compare-start-small');
  await pickSide('选择资源 A');
  await picker.getByRole('button',{name:'模型',exact:true}).click();
  await picker.locator('.mini-kind.model').first().waitFor();
  await shot('compare-picker-small');
  await search.fill('BAAI/bge-m3');
  await option('BAAI/bge-m3').click();
  await p.locator('.compare-suggestions button').first().click();
  await p.locator('.comparison-summary').waitFor();
  await p.getByText('清空重选',{exact:true}).click();
  await p.setViewportSize({width:1440,height:920});
  await p.goto(url+'/compare?a=model-bge-m3');
  await p.locator('.compare-slot.slot-a a').first().waitFor();
  await p.keyboard.press('/');
  await search.fill('vllm-project/vllm');
  await option('vllm-project/vllm').click();
  await p.locator('.comparison-notice').waitFor();
  assert.equal(await p.locator('.comparison-list tbody tr').count(),44);
  assert.match(await p.locator('.comparison-list button[aria-pressed=true]').textContent(),/全部关联/);
  await p.getByText('清空重选',{exact:true}).click();
  for(const [example,count] of [['all-MiniLM-L6-v2 与 all-mpnet-base-v2',7],['stackexchange_xml 与 WikiAnswers',10],['Transformers 与 vLLM',3]]){
   await p.getByText(example,{exact:true}).click();
   await p.locator('.comparison-list tbody tr').first().waitFor();
   assert.equal(await p.locator('.comparison-list tbody tr').count(),count);
   if(count!==3)await p.getByText('清空重选',{exact:true}).click();
  }
  await p.getByText('包含一般参考',{exact:true}).click();
  await p.locator('.compare-tabs button').last().click();
  const n=await p.locator('.comparison-list tbody tr').count();
  assert(n>=74);
  await p.getByRole('link',{name:'资源目录',exact:true}).click();
  await p.getByLabel('搜索资源目录').fill('BAAI/bge-m3');
  await p.locator('.directory[aria-busy=false]').waitFor();
  await p.locator('.resource-name').first().click();
  await p.getByText('返回模型目录',{exact:true}).click();
  assert.equal(await p.getByLabel('搜索资源目录').inputValue(),'BAAI/bge-m3');
  for(const [name,route,locator] of [
    ['catalog','/resources','.directory td'],['detail','/entities/model-bge-m3','.relations-table td'],
    ['analysis','/analysis','.analysis-table td'],['compare','/compare?a=repository-155220641&b=repository-599547518','.comparison-list td'],
    ['lab','/research?tab=ablation','.lab-stats'],['network','/research?tab=network','.lab-page td']
  ]){
   await p.setViewportSize({width:390,height:844});await p.goto(url+route);
   await p.locator(locator).first().waitFor();await shot(name+'-small');
  }
  }
  }
  if(!process.argv.includes('--course-only')){
   await p.setViewportSize({width:1440,height:920});
   const verify=async (a,l,t,x)=>{
    for(const [k,n] of Object.entries({affected:a,lost:l,total:t,...(x===undefined?{}:{extra:x})})){
     await p.locator('.im-count.im-'+k).getByText(String(n),{exact:true}).first().waitFor();
    }
   };
   await p.goto(url+'/?center=model-bge-m3&selected=repository-673596675');
   const impactLink=p.getByRole('link',{name:'仓库影响分析',exact:true});
   await impactLink.waitFor();
   assert.match(await impactLink.innerText(),/全图中 2 项资源/);
   await p.getByText(/当前视图 1 个 · 2 条关系/).waitFor();
   assert.equal(await p.locator('.node-actions .repo-impact-link').count(),0);
   await shot('impact-link');
   await impactLink.click();
   await verify(2,2,1);
   await p.locator('.im-slot').first().getByText('FlagOpen/FlagEmbedding',{exact:true}).waitFor();
   await p.getByText(/不会修改仓库或图谱/).waitFor();
   assert.equal(await p.getByLabel('交换仓库').count(),0);
   await shot('impact-single');
   await p.goBack();
   await impactLink.waitFor();
   await p.setViewportSize({width:390,height:844});
   await impactLink.scrollIntoViewIfNeeded();await shot('impact-link-small');
   await impactLink.click();await verify(2,2,1);
   await p.goto(url+'/?center=model-bge-m3&selected=repository-553436055');
   await p.locator('.inspector-card .entity-title').filter({hasText:'RetroMAE'}).waitFor();
   assert.equal(await impactLink.count(),0);
   await p.setViewportSize({width:1440,height:920});
   await p.goto(url+'/compare?a=repository-155220641&b=repository-599547518');
   await p.getByText('联合影响分析',{exact:true}).click();
   await verify(74,53,51,0);
   await shot('impact');
   await p.getByText(/联合新增最多/).first().click();
   await verify(41,29,29,7);
   await p.locator('.im-count.im-extra').click();
   assert.equal(await p.locator('.im-row').count(),7);
   await shot('impact-joint');
   await p.locator('.im-diagram-link').first().click();
   assert.equal(await p.locator('.im-branch button.gone').count(),2);
   await p.getByText('下一项',{exact:true}).click();
   await shot('impact-graph');
   await p.getByText('资源与证据',{exact:true}).click();
   await p.locator('.im-tool').first().click();
   await p.locator('dialog[open] .evidence-method').waitFor();
   await p.keyboard.press('Escape');
   await p.locator('dialog[open]').waitFor({state:'detached'});
   for(const label of ['场景 JSON','明细 CSV']){
    const [file]=await Promise.all([p.waitForEvent('download'),p.getByText(label,{exact:true}).click()]);
    const text=require('node:fs').readFileSync(await file.path(),'utf8');
    if(label.endsWith('JSON')){
     const report=JSON.parse(text);
     assert.equal(report.summary.extra,7);assert.equal(report.rows.length,41);
     assert.equal(report.rows.filter(r=>r.extra).length,7);
    }else{assert(text.includes('证据关联ID')&&text.includes('vllm-project/vllm'))}
   }
   await p.getByText('单仓库排名',{exact:true}).click();
   await p.locator('.im-ranking-list button').first().waitFor();await shot('impact-rank');
   await p.getByText('双仓库组合',{exact:true}).click();
   await p.locator('.im-pairs button').first().waitFor();
   await p.getByText('任务与发布者',{exact:true}).click();await p.locator('.im-track').first().waitFor();
   await p.getByLabel('取消选择第二个仓库').click();
   await verify(40,22,22);
   await p.getByLabel('添加第二个仓库').click();
   await p.getByLabel('搜索仓库',{exact:true}).fill('huggingface/transformers');
   await p.keyboard.press('Enter');
   await verify(74,53,51,0);
   await p.getByLabel('交换仓库').click();await verify(74,53,51,0);
   await p.getByLabel('模拟关系角色').selectOption('training_tool');
   await p.locator('.im-result').waitFor();
   await p.getByRole('button',{name:'重置',exact:true}).click();
   await verify(74,53,51,0);
   await p.setViewportSize({width:390,height:844});
   await p.goto(url+'/research?tab=impact');await verify(74,53,51,0);
   await shot('impact-mobile');
   await p.locator('.im-count.im-retained,.im-legend button').last().click();
   await shot('impact-details-mobile');
   await p.locator('.im-diagram-link').first().click();
   await shot('impact-graph-mobile');
  }
  }
  assert.deepEqual(errors,[]);
 }finally{if(browser)await browser.close();server.kill()}
})().catch(e=>{console.error(e);process.exitCode=1})

