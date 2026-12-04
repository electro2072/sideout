export interface IGameResult {
    roles: any;
    sets: Array<ISet>;
    match: IMatch;
    meta: IMeta;
}

interface ISet {
    set: number;
    final: Array<any>;
    starting: Array<any>;
    flow: Array<any>;
    subs: Array<any>;
    timeouts: Array<any>;
    timeout_effect: Array<any>;
    turns: Array<any>;
    points: Array<any>;
    errors: Array<any>;
    sub_moves: Array<any>;
}

interface IMatch {
    attacks: Array<any>;
    serves: Array<any>;
    errors: Array<any>;
    rallies: Array<any>;
    sets_by: Array<any>;
    sub_cards: Array<any>;
}

interface IMeta {
    id: string;
    season: string; //"023"
    seasonName: string; //"HK흥국금융 2026~2027 V-리그"
    gender: string; //"men"
    league: string; //"regular"
    gnum: number; //19
    home: string; //"우리카드"
    away: string; //"대한항공"
    date: string; //"2026-11-11"
    rount: string; //"1"
}