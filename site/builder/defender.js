const DefenderSettings=(()=>{
  'use strict';
  const defaults={checkOnly:false,maxAgeHours:0,timeoutSeconds:120,failOnError:false};
  function validate(s){
    if(!s||Object.keys(s).length!==4||typeof s.checkOnly!=='boolean'||typeof s.failOnError!=='boolean')return ['Invalid Microsoft Defender settings.'];
    const errors=[];
    if(!Number.isInteger(s.maxAgeHours)||s.maxAgeHours<0||s.maxAgeHours>720)errors.push('Enter a maximum age from 0 to 720 hours.');
    if(!Number.isInteger(s.timeoutSeconds)||s.timeoutSeconds<15||s.timeoutSeconds>600||s.checkOnly&&s.timeoutSeconds!==120)errors.push('Use a timeout from 15 to 600 seconds for updates only.');
    return errors;
  }
  function commands(s){
    const errors=validate(s);
    if(errors.length)throw Error(errors.join(' '));
    const params={};
    if(s.checkOnly)params.CheckOnly=true;
    if(s.maxAgeHours)params.MaxAgeHours=s.maxAgeHours;
    if(!s.checkOnly&&s.timeoutSeconds!==defaults.timeoutSeconds)params.TimeoutSeconds=s.timeoutSeconds;
    if(s.failOnError)params.FailOnError=true;
    return [{name:'Add-OSDStageDefenderUpdate',params,dest:true}];
  }
  function field(key,label,hint,control){
    const id='defender-'+key;
    return '<div class="field component-help-field"><div class="component-list-label"><label for="'+id+'">'+label+'</label>'+
      FoundationHelp.control(label,id,hint)+'</div>'+control+'</div>';
  }
  function number(s,key,label,hint,min,max){
    const val=Number.isInteger(s[key])?s[key]:'';
    return field(key,label,hint,'<input type="number" step="1" id="defender-'+key+'" min="'+min+'" max="'+max+'" required value="'+val+'">');
  }
  function form(s){
    const advanced=s.maxAgeHours!==0||s.timeoutSeconds!==120||s.failOnError;
    return field('action','Action','Update security intelligence through Windows Update only. Without a connection, deployment continues. Check only reads the local status without downloading anything.',
      '<select id="defender-action"><option value="Update"'+(!s.checkOnly?' selected':'')+'>Update</option><option value="CheckOnly"'+(s.checkOnly?' selected':'')+'>Check only</option></select>')+
      '<details class="defender-options"'+(advanced?' open':'')+'><summary>Advanced options</summary>'+
      number(s,'maxAgeHours','Maximum age (hours)',s.checkOnly?'Report definitions older than this limit as out of date. Set 0 to report status without an age limit.':'Skip the update if the installed definitions are newer than this limit. Set 0 to always request an update.',0,720)+
      (s.checkOnly?'':number(s,'timeoutSeconds','Timeout (seconds)','Maximum time to wait for Windows Update. The default is 120 seconds.',15,600))+
      '<div class="component-help-field component-check-help"><label class="inlinecheck"><input type="checkbox" id="defender-failOnError"'+(s.failOnError?' checked':'')+'>Fail deployment on error</label>'+
      FoundationHelp.control('Fail deployment on error','defender-failOnError','Report a failure for Defender errors instead of a warning. A missing network connection always skips the update and allows deployment to continue.')+'</div></details>';
  }
  function mount(root,s,render,update){
    const input=key=>root.querySelector('#defender-'+key);
    input('action').onchange=()=>{
      s.checkOnly=input('action').value==='CheckOnly';
      if(s.checkOnly)s.timeoutSeconds=defaults.timeoutSeconds;
      render();
      input('action').focus({preventScroll:true});
    };
    for(const key of ['maxAgeHours','timeoutSeconds']){
      const el=input(key);
      if(el)el.oninput=()=>{s[key]=el.valueAsNumber;update();};
    }
    input('failOnError').onchange=()=>{s.failOnError=input('failOnError').checked;update();};
  }
  return {defender:{
    title:'Microsoft Defender Update',builderId:'DefenderUpdate',icon:'defender',
    description:'Check or update Microsoft Defender security intelligence before other components.',
    defaults,validate,commands,form,mount,
    detail:s=>(s.checkOnly?'Check only':'Update via Windows Update')+(s.maxAgeHours?' · '+s.maxAgeHours+' h':'')
  }};
})();
