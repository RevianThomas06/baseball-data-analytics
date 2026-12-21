'use strict';
let year=2019,min=350,group='Infield',metric='MAE',source='Portfolio example';
const regions={Infield:['1B','2B','3B','SS'],Outfield:['LF','CF','RF'],Battery:['P','C']};
const average=x=>x===null?'—':x.toFixed(3).replace(/^0/,'');
function render(){
  if(page===0){
    const stats=Model.sum(Model.stints.filter(s=>s.year===year));
    show('Batting across seasons','Team A · Seven seasons of fictional batting records.',
      metrics([['At bats',stats.ab.toLocaleString('en-US'),year+' season'],['Hits',stats.h.toLocaleString('en-US'),year+' season'],
        ['Batting average',average(stats.avg),'Hits ÷ at bats']])+
      pair(panel('Hits per 1,000 at bats',chart(Model.seasons.map(s=>[s.year,s.rate]),'Team rate')+
        '<p>One player has two stints in each season. The team rate uses all opportunities.</p>'),
        panel('Season leaders',table(['Player','Hits','At bats','AVG'],Model.leaders(year,min).slice(0,5).map(p=>[p.player,p.h,p.ab,average(p.avg)]))+
          choose('Minimum at bats','min',['0','350','400','450'],String(min)))),
      choose('Season','year',Model.seasons.map(s=>String(s.year)),String(year)));
  }else if(page===1){
    const positions=Model.positions.filter(r=>regions[group].includes(r[0]));
    show('Who played where?','Team A · Compare defensive responsibilities in the 2019 season.',
      pair(panel('Field positions','<img src="docs/diamond.svg" alt="Baseball diamond with nine labelled field positions">'+
        row('Selected group',pill(regions[group].join(' · ')))),
        panel(group+' comparison',table(['Position','Putouts','Assists','Errors'],positions.map(([code,name,...stats])=>[code+' · '+name,...stats]))+
        '<p>Position affects the opportunities to record a putout or assist. Read these counts alongside the role on the field.</p>')),
      choose('Group','position',Object.keys(regions),group));
  }else{
    const rows=source==='Portfolio example'?Model.example:fitted;
    const errors=Model.errors(rows,metric);
    show('Model comparison','Five held-out player records · Target variable is hits.',
      pair(panel('Predictions and observations',table(['ID','Observed','Linear','Ridge','Lasso'],rows)+
        choose('Prediction source','source',['Portfolio example','Fitted with Python'],source)+
        '<p>'+(source==='Portfolio example'?'These fixed predictions reproduce the original worked example.':'Python trained each model on 2014–2018 records using previous-season data. The target season is 2019.')+'</p>'),
      panel(metric==='MAE'?'Mean absolute error':'Root mean squared error',
        bars(['Linear','Ridge','Lasso'].map((m,i)=>[m,errors[i],errors[i].toFixed(2)+' hits']))+
        '<p>Lower is better on this sample. Five records are too few to draw conclusions about a full league.</p>'),'wide'),
      choose('Error measure','metric',['MAE','RMSE'],metric));
  }
}
document.addEventListener('change',e=>{
  const v=e.target.value;
  switch(e.target.name){
    case 'year':year=Number(v);break;
    case 'min':min=Number(v);break;
    case 'position':group=v;break;
    case 'metric':metric=v;break;
    case 'source':source=v;break;
  }
  render();
});

render();
