const {test} = require('node:test');
const assert = require('node:assert/strict');
const m = require('../engine.js');

test('stints collapse into players without losing opportunities',()=>{
  assert.equal(m.leaders(2019,0).length,10);
  assert.deepEqual(m.sum(m.stints.filter(s=>s.year===2019)),{ab:4000,h:1044,avg:0.261});
  assert.equal(m.leaders(2019,350)[0].avg,0.3);
  assert.equal(m.sum([]).avg,null);
});
test('the plotted trend matches the raw stints',()=>{
  for(const s of m.seasons) assert.equal(Math.round(m.sum(m.stints.filter(x=>x.year===s.year)).avg*1000),s.rate);
});
test('same five observations for every model',()=>{
  assert.deepEqual(m.errors(m.example,'MAE'),[5,3,4]);
  assert.ok(m.errors(m.example,'RMSE')[1]>3);
});
