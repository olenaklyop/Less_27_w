describe("ageClassification", () => {
    it("0 повертає null", () => {
        expect(ageClassification(0)).toBe("Дитинство");
    });
    it("1-24 повертає Дитинство", () => {
        expect(ageClassification(2)).toBe("Дитинство");
        expect(ageClassification(13)).toBe("Дитинство");
        expect(ageClassification(24)).toBe("Дитинство");
    });
    it("25-44 Молодість", () =>{
        expect(ageClassification(29)).toBe("Молодість");
        expect(ageClassification(38)).toBe("Молодість");
        expect(ageClassification(44)).toBe("Молодість"); 
    });
    it("45-65 Зрілість", () =>{
        expect(ageClassification(45)).toBe("Зрілість");
        expect(ageClassification(55)).toBe("Зрілість");
        expect(ageClassification(65)).toBe("Зрілість"); 
    });
    it("66-75 Старість", () =>{
        expect(ageClassification(68)).toBe("Старість");
        expect(ageClassification(73)).toBe("Старість");
        expect(ageClassification(75)).toBe("Старість"); 
    });
    it("76-90 Довголіття", () =>{
        expect(ageClassification(77)).toBe("Довголіття");
        expect(ageClassification(84)).toBe("Довголіття");
        expect(ageClassification(90)).toBe("Довголіття"); 
    });
    it("повертає null для більше ніж 122 років", () => {
        expect(ageClassification(123)).toBeNull();
      });
        
});

describe("weekFn", () => {
    it("1 Понеділок", () => {
        expect(weekFn(1)).toBe("Понеділок");
    });
    it("2 Вівторок", () => {
        expect(weekFn(2)).toBe("Вівторок");
    });
    it("3 Середа", () => {
        expect(weekFn(3)).toBe("Середа");  
    });
    it("4 Четвер", () => {
        expect(weekFn(4)).toBe("Четвер");
    });
    it("5 П'ятниця", () => {
        expect(weekFn(5)).toBe("П'ятниця");
    });
    it("6 Субота", () => {
        expect(weekFn(6)).toBe("Субота");  
    });
    it("7 Неділя", () => {
        expect(weekFn(7)).toBe("Неділя");  
    });
    it("повертає null, якщо більше ніж 7", () => {
       
     expect(weekFn(8)).toBeNull();  
   });
});
