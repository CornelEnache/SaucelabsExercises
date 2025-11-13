import { createRandomString } from '../../support/Helpers/utils';
export const checkoutFormData = {
  errorData: {
    emptyFirstName: {
      firstName: '',
      lastName: 'Fake Last Name',
      zipCode: '12345',
    },
    emptyLastName: {
      firstName: 'Fake First Name',
      lastName: '',
      zipCode: '12345',
    },
    emptyZipCode: {
      firstName: 'Fake First Name',
      lastName: 'Fake Last Name',
      zipCode: '',
    },
    longLength: {
      firstName: `Fake Name${createRandomString(100)}`,
      lastName: `Fake Last Name${createRandomString(100)}`,
      zipCode: `${createRandomString(100)}`,
    },
    specialCharacters: {
      firstName: '!@#$%^&*()',
      lastName: '!@#$%^&*()',
      zipCode: '!@#$%^&*()',
    },
  },

  validData: {
    validData: {
      firstName: 'Fake Name',
      lastName: 'Fake Pass',
      zipCode: '12345',
    },
  },
};
