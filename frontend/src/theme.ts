// Canvas renderers need resolved colors, not CSS variable references.
export function readPalette(){
 const css=getComputedStyle(document.documentElement);
 const color=(key:string)=>css.getPropertyValue('--'+key).trim();
 return {
  page:color('page'),surface:color('surface'),ink:color('ink'),body:color('body'),
  muted:color('muted'),line:color('line'),accent:color('accent'),onAccent:color('on-accent'),
  model:color('model'),dataset:color('dataset'),repository:color('repository'),
  reference:color('reference'),violet:color('violet'),pending:color('warning'),bar:color('bar'),secondary:color('secondary'),
  quadrants:{core_hub:color('bar'),hidden_gem:color('secondary'),star_heavy:color('amber'),
   niche:color('neutral'),unknown:color('muted')}
 };
}
