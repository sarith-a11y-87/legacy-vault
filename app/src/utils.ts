import type { Asset, Currency } from "./types";


export const totalNetWorth = (assets: Asset[]): number =>{
    return assets.reduce((total, asset) => {
        return total + asset.value;
    }, 0);
}


export const formatMoney = (amount: number, currency: Currency): string => {
    return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: currency,
    }).format(amount);
};