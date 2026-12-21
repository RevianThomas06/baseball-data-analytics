'use strict';
const Model = (()=>{
  // Stints are the source rows. Aggregate opportunities before calculating a rate.
  const players=['B-14','B-32','B-25','B-06','B-08','B-09','B-18','B-47','B-13','B-28'];
  const seasons=[242,256,251,267,272,263,261].map((rate,i)=>({year:2013+i,rate}));
  const stints=seasons.flatMap(({year,rate},i)=>{
    const atBats=[440,520,417,455,380,360,370,365,348,345];
    const hits=[132,150,115,123,98,91,89,84,82,80].map((h,j)=>
      h+Math.round((rate-261)*atBats[j]/1000)+(i===6?0:(i*7+j*3)%9-4));
    hits[9]+=4*rate-hits.reduce((s,h)=>s+h,0);
    return players.flatMap((player,j)=>{
      const ab=atBats[j],h=hits[j];
      return j===0?[{year,player,stint:1,ab:120,h:33},{year,player,stint:2,ab:ab-120,h:h-33}]:
        [{year,player,stint:1,ab,h}];
    });
  });
  function sum(rows){
    const ab=rows.reduce((s,r)=>s+r.ab,0),h=rows.reduce((s,r)=>s+r.h,0);
    return {ab,h,avg:ab?h/ab:null};
  }
  const leaders=(year,min)=>players.map(player=>({player,...sum(stints.filter(s=>s.year===year&&s.player===player))}))
    .filter(r=>r.ab>=min).sort((a,b)=>b.avg-a.avg);
  const positions=[
    ['P','Pitcher',61,128,4],['C','Catcher',818,57,5],['1B','First base',942,64,7],
    ['2B','Second base',250,395,11],['3B','Third base',88,274,14],['SS','Shortstop',176,394,9],
    ['LF','Left field',211,11,4],['CF','Centre field',305,9,3],['RF','Right field',242,12,5]
  ];
  const example=[
    ['B-14',132,126,129,124],['B-32',150,154,151,147],['B-25',115,109,112,110],
    ['B-06',123,127,126,124],['B-08',98,103,103,101]
  ];
  function errors(data,metric){
    return [2,3,4].map(col=>{
      const deltas=data.map(r=>Math.abs(r[1]-r[col]));
      if(metric==='MAE') return deltas.reduce((s,n)=>s+n,0)/data.length;
      if(metric==='RMSE') return Math.sqrt(deltas.reduce((s,n)=>s+n*n,0)/data.length);
      throw Error('Unknown metric');
    });
  }
  return {seasons,stints,sum,leaders,positions,example,errors};
})();
if (typeof module !== 'undefined') module.exports = Model;
