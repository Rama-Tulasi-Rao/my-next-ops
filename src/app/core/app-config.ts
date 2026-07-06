/**
 * Runtime configuration.
 *
 * contactEndpoint: paste the deployed Google Apps Script Web App URL here to
 * make the contact form deliver enquiries by email AND append them to your
 * Google Sheet. See src/assets/apps-script/Code.gs and
 * src/assets/apps-script/SETUP.md for the 5-minute setup.
 *
 * While this is empty the form validates and shows a success state without
 * sending anything — handy for local development.
 */
export const APP_CONFIG = {
  contactEndpoint: '',
};
