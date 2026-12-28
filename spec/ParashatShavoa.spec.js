const HebrewYear = require('../dist/HebrewYear').default;

// built from 1 November, which always falls inside the Hebrew year that started that autumn
const hebrewYear = (year) => new HebrewYear(new Date(year - 3761, 10, 1));

describe('every year type has a parasha table', () => {
    it('should build every year from 5700 to 6000', () => {
        const failed = [];
        for (let year = 5700; year <= 6000; year++) {
            try {
                hebrewYear(year);
            } catch (e) {
                failed.push(year);
            }
        }
        expect(failed).toEqual([]);
    });

    // 5790 is a leap year of type בחה
    it('should read the parashot of 5790', () => {
        const year = hebrewYear(5790);
        const parasha = (y, m, d) => year.getDay(new Date(y, m - 1, d, 12)).parasha;
        expect(parasha(2029, 10, 6)).toBe('בראשית');
        expect(parasha(2030, 3, 9)).toBe('פקודי');
        expect(parasha(2030, 7, 27)).toBe('מטות-מסעי');
        expect(parasha(2030, 9, 21)).toBe('נצבים-וילך');
    });
});
