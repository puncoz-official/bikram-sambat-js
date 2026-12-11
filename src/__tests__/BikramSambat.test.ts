import { ADToBS, BSToAD } from ".."

test("AD to BS conversion", () => {
    expect(ADToBS("2019-08-25")).toBe("2076-05-08")
})

test("BS to AD conversion", () => {
    expect(BSToAD("2076-05-08")).toBe("2019-08-25")
})

describe("2082 BS month lengths", () => {
    test.each([
        ["2082-01-31", "2025-05-14"], // Baisakh 31
        ["2082-03-32", "2025-07-16"], // Asar 32
        ["2082-06-31", "2025-10-17"], // Asoj 31
        ["2082-09-30", "2026-01-14"], // Poush 30
    ])("%s <-> %s", (bs, ad) => {
        expect(BSToAD(bs)).toBe(ad)
        expect(ADToBS(ad)).toBe(bs)
    })
})

describe("2083 BS month lengths", () => {
    test.each([
        ["2083-06-31", "2026-10-17"], // Asoj 31
        ["2083-07-01", "2026-10-18"], // Kartik 1
        ["2083-08-29", "2026-12-15"], // Mangsir 29 (last day)
        ["2083-09-01", "2026-12-16"], // Poush 1
        ["2083-09-30", "2027-01-14"], // Poush 30
        ["2083-10-01", "2027-01-15"], // Magh 1
        ["2083-10-29", "2027-02-12"], // Magh 29 (last day)
        ["2083-11-01", "2027-02-13"], // Falgun 1
    ])("%s <-> %s", (bs, ad) => {
        expect(BSToAD(bs)).toBe(ad)
        expect(ADToBS(ad)).toBe(bs)
    })

    test("year ends on Chaitra 30 and 2084 starts the next day", () => {
        expect(BSToAD("2083-12-30")).toBe("2027-04-13")
        expect(BSToAD("2084-01-01")).toBe("2027-04-14")
    })
})
