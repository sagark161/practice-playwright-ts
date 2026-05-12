import { type Locator, type Page } from "@playwright/test";
import { BasePage } from "./base/BasePage";

export class PracticeFormPage extends BasePage{
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly email: Locator;
  readonly submitButton: Locator;
  readonly formSubmitConfirmHeading : Locator;
  readonly mobileNumber : Locator;

  constructor(page: Page) {
    super(page);
    this.firstName = page.getByLabel("First Name");
    this.lastName = page.getByLabel("Last Name");
    this.email = page.getByLabel("Email");
    this.submitButton = page.getByRole("button", { name: "Submit Form" });
    this.mobileNumber = page.getByLabel('Mobile (10 Digits)');

    this.formSubmitConfirmHeading = page.getByRole('heading', { name : 'Thanks for submitting the form'});
  }

  async fillFormFromJson(form: PracticeFormData) {
    await this.firstName.fill(form.firstName);
    await this.lastName.fill(form.lastName);
    if(form.email){
        await this.email.fill(form.email);
    }
    await this.mobileNumber.fill(form.mobile);
    await this.submitButton.click();
  }
}
