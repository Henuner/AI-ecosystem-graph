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
  p.on('pageerror',e=>errors.push(e.message));
  p.on('response',r=>{if(r.status()>=400)errors.push(r.url()+r.status())});
  const shot=async(name)=>{await p.waitForTimeout(900);await p.screenshot({path:path.join(root,'data/cache/browser-test',name+'.png')});assert(await p.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth),name+' overflow');console.log(name,'ok');};
  if(!process.argv.includes('--course-only')&&!process.argv.includes('--impact-only')){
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
  await p.getByText('查找路径',{exact:true}).click();
  await p.getByPlaceholder('输入资源名并选择').last().fill('Shitao/bge-m3-data');
  await p.locator('.path-options button').first().click();
  await p.locator('.path-step button').first().click();
  await p.locator('.path-proof .evidence-method').first().waitFor();
  await shot('path');
  await p.getByText('资源目录',{exact:true}).first().click();
  await p.locator('tbody tr').first().waitFor();await shot('catalog');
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
  await p.getByText('筛选与示例',{exact:true}).click();
  await p.getByLabel('按任务筛选').waitFor();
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
  await p.getByText('全局骨架',{exact:true}).click();
  await p.getByText('核心生态骨架图',{exact:true}).waitFor();
  await p.locator('.graph-card[aria-busy=false]').waitFor();await shot('backbone');
  await p.getByText('局部图谱',{exact:true}).click();
  await p.locator('.inspector-card .entity-title').waitFor();
  await p.getByText('筛选与示例',{exact:true}).click();
  const toggles=p.locator('.filter-group').first().getByRole('button');
  for(let i=0;i<3;i++)await toggles.nth(i).click();
  await p.getByText('重置筛选',{exact:true}).waitFor();
  await toggles.first().click();
  await p.locator('.graph-card[aria-busy=false] canvas').first().waitFor();
  await p.getByText('重置',{exact:true}).click();
  await p.getByText('筛选与示例',{exact:true}).click();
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

