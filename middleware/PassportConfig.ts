import passport from 'passport';

import { PassportStrategy } from '../interfaces';

// export default class PassportConfig {
//     /*
//      FIX ME 😭 FIXED
//      The problem with this class is... if the caller forgets to call
//      the addStrategies method...our program won't work. 

//      Solution: You should refactor this class to take a constructor
//      which receives strategies: PassportStrategy[]. Internally...call 
//      the addStrategies method within the constructor and make addStragies
//      private from the outside world. This way, we can GUARANTEE that our
//      passport strategies are added when this class is created. ⭐️
//     */
//     addStrategies(strategies: PassportStrategy[]): void {
//         strategies.forEach((passportStrategy: PassportStrategy) => {
//             passport.use(passportStrategy.name, passportStrategy.strategy);
//         });
//     }
// }

export default class PassportConfig {
    private readonly strategies: PassportStrategy[];

    constructor(strategies: PassportStrategy[]) {
        this.strategies = strategies;
        this.addStrategies();
    }

    private addStrategies(): void {
        this.strategies.forEach((strategy: PassportStrategy) => {
            passport.use(strategy.name, strategy.strategy)
        })
    }
}
