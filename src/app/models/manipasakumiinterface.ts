export interface ManiPasakumiinterface {
    id?: number;
    jahtasNosaukums: string;
    jahtasApraksts: string;
    pasakumaDatums: string;
    pasakumaLaiks: string;
    pasakumaVieta: string;
    dalibniekuSkaits: number;
    pieteikusiesDalibnieki?: number;
}


export interface PasakumuSaraksts {
    pasakumaArrays: ManiPasakumiinterface[];
}