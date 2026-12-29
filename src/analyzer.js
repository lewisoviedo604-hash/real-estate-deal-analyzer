/** All amounts in USD; rates are percentages (e.g. 7.5). */
export function analyze(input) {
  const fields = ['purchase','repairs','closing','arv','saleRate','holding','assignment','rent','vacancyRate','expenses','downRate','interestRate','years'];
  for (const key of fields) {
    if (typeof input[key] !== 'number' || !Number.isFinite(input[key]) || input[key] < 0) throw new RangeError('Invalid '+key);
  }
  for (const key of ['saleRate','vacancyRate','downRate']) if (input[key] > 100) throw new RangeError(key+' cannot exceed 100%');
  if (!Number.isInteger(input.years) || input.years < 1 || input.years > 50) throw new RangeError('Loan term must be 1–50 whole years');
  const {purchase,repairs,closing,arv,saleRate,holding,assignment,rent,vacancyRate,expenses,downRate,interestRate,years}=input;
  const saleCosts = arv*saleRate/100;
  const projectCost = purchase+repairs+closing+holding+saleCosts;
  const flipProfit = arv-projectCost;
  const buyerCost = projectCost+assignment;
  const buyerProfit = arv-buyerCost;
  const loan = purchase*(1-downRate/100);
  const monthlyRate = interestRate/1200;
  const payments = years*12;
  const debtService = loan === 0 ? 0 : monthlyRate === 0 ? loan/payments : loan*monthlyRate/(-Math.expm1(-payments*Math.log1p(monthlyRate)));
  const effectiveRent = rent*(1-vacancyRate/100);
  const noi = effectiveRent-expenses;
  const cashFlow = noi-debtService;
  const cashInvested = purchase-loan+repairs+closing;
  return {saleCosts,projectCost,flipProfit,flipRoi:projectCost>0?100*flipProfit/projectCost:null,buyerCost,buyerProfit,loan,debtService,effectiveRent,noi,cashFlow,cashInvested,cashOnCash:cashInvested>0?1200*cashFlow/cashInvested:null,capRate:purchase+repairs>0?1200*noi/(purchase+repairs):null,dscr:debtService>0?noi/debtService:null};
}
export const example=Object.freeze({purchase:180000,repairs:30000,closing:6000,arv:275000,saleRate:6,holding:8000,assignment:10000,rent:2200,vacancyRate:5,expenses:650,downRate:25,interestRate:7,years:30});

/** Illustrative stress tests, not forecasts. Change exit value and rent by 10%, and repairs by 15%. */
export function sensitivity(input) {
  const base=analyze(input);
  const down=analyze({...input,arv:input.arv*0.9,rent:input.rent*0.9,repairs:input.repairs*1.15});
  const up=analyze({...input,arv:input.arv*1.1,rent:input.rent*1.1,repairs:input.repairs*0.85});
  return [['Downside',down],['Base case',base],['Upside',up]].map(([label,r])=>({label,flipProfit:r.flipProfit,buyerProfit:r.buyerProfit,cashFlow:r.cashFlow}));
}
