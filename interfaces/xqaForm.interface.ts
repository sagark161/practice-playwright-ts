interface PracticeFormData {
    firstName: string,
    lastName: string,
    email?: string,
    gender?: 'Male' | 'Female' | 'Other',
    mobile: string,
    hobbies?: string[]
}