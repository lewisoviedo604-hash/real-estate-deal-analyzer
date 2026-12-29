import {test} from 'node:test';
import assert from 'node:assert/strict';
import {analyze,example,sensitivity} from '../src/analyzer.js';
const near=(a,b)=>assert.ok(Math.abs(a-b)<0.01, String(a)+' != '+b);
test('example flip and wholesale reconcile',()=>{const a=analyze(example);near(a.saleCosts,16500);near(a.projectCost,240500);near(a.flipProfit,34500);near(a.buyerCost,250500);near(a.buyerProfit,24500);});
test('rental with amortization',()=>{const a=analyze(example);near(a.loan,135000);near(a.debtService,898.16);near(a.noi,1440);near(a.cashFlow,541.84);near(a.cashInvested,81000);});
test('zero rate is supported',()=>near(analyze({...example,interestRate:0}).debtService,375));
test('cash purchases have no debt ratio',()=>{const a=analyze({...example,downRate:100});assert.equal(a.debtService,0);assert.equal(a.dscr,null);});
test('negative profits remain negative',()=>assert.ok(analyze({...example,arv:150000}).flipProfit<0));
test('invalid inputs rejected',()=>{for(const v of [{purchase:-1},{rent:NaN},{downRate:101},{years:0},{years:1.5}])assert.throws(()=>analyze({...example,...v}),RangeError);});
test('zero investment ratios undefined',()=>{const a=analyze({...example,purchase:0,repairs:0,closing:0,arv:0,holding:0});assert.equal(a.flipRoi,null);assert.equal(a.cashOnCash,null);assert.equal(a.capRate,null);});

test('stress tests reconcile and bracket baseline',()=>{const [down,base,up]=sensitivity(example);near(base.flipProfit,34500);near(down.flipProfit,4150);near(up.flipProfit,64850);assert.ok(down.cashFlow<base.cashFlow&&base.cashFlow<up.cashFlow);near(down.buyerProfit,down.flipProfit-10000);});
