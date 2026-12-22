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
  await p.getByRole('button',{name:'更换右侧资源'}).click();
  await p.getByLabel('右侧资源',{exact:true}).fill('vllm-project/vllm');
  await p.locator('#compare-b-options button').first().click();
  await p.locator('.comparison-list tbody tr').first().waitFor();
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
    ['analysis','/analysis','.analysis-table td'],['compare','/compare','.comparison-list td'],
    ['lab','/research?tab=ablation','.lab-stats'],['network','/research?tab=network','.lab-page td']
  ]){
   await p.setViewportSize({width:390,height:844});await p.goto(url+route);
   await p.locator(locator).first().waitFor();await shot(name+'-small');
  }
  }
  assert.deepEqual(errors,[]);
 }finally{if(browser)await browser.close();server.kill()}
})().catch(e=>{console.error(e);process.exitCode=1})

