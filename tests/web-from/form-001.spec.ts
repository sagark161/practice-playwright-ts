import { test, expect } from "@playwright/test";
import { PracticeFormPage } from "../../pages/PracticeFormPage";
import { UI_TEXT } from "../../constants/CommonText";
import { xqaForms } from "../../test-data/forms-data/practiceFormData.json";

// #Data-Driven Testing
test.describe("Form related tests", () => {
  const forms: PracticeFormData[] = xqaForms  as PracticeFormData[];
  forms.forEach((form) => {
    // Test runs on multiple data sets from json file
    test(`should submit form with data from json file for form: ${form.firstName}`, async ({
      page,
    }) => {
      
      await page.goto("https://xqa.io/practice/practice-form");
      const practiceFormPage = new PracticeFormPage(page);
      await practiceFormPage.fillFormFromJson(form);

      await expect(practiceFormPage.formSubmitConfirmHeading).toBeVisible();
      await practiceFormPage.common.clickButton(UI_TEXT.BUTTONS.CLOSE);
    });
  });
});
