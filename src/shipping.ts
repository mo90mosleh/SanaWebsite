import type {SavedAddress} from './domain';
export type ShippingChoice={mode:'direct'|'freight'|'postal'|'snap';carrier?:string};
export const shippingLabels={direct:'ارسال مستقیم',freight:'ارسال از طریق باربری',postal:'ارسال از طریق پست/تیپاکس',snap:'ارسال از طریق اسنپ'};
const normalized=(s:string)=>s.replace(/ي/g,'ی').replace(/ك/g,'ک').replace(/[\s\u200c]/g,'');
export function shippingAllowed(mode:ShippingChoice['mode'],address?:SavedAddress){const city=normalized(address?.city||'');return mode==='direct'?['تهران','کرج','قزوین','قم'].includes(city):mode==='snap'?['تهران','کرج'].includes(city):mode==='postal'||mode==='freight'}
export function validateShipping(choice:ShippingChoice,address?:SavedAddress):ShippingChoice{if(!shippingAllowed(choice.mode,address))throw Error('این روش ارسال برای شهر نشانی انتخاب‌شده فعال نیست');const carrier=choice.carrier?.trim();if((carrier?.length||0)>100)throw Error('نام باربری حداکثر ۱۰۰ نویسه باشد');return {mode:choice.mode,...(choice.mode==='freight'&&carrier?{carrier}:{})}}
