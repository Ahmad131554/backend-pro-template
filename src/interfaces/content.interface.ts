export interface IContentPage {
  _id?: string;
  title: string;
  content: string;
  createdAt?: Date;
  updatedAt?: Date;
}

// Content page types
export enum ContentPageType {
  PRIVACY_POLICY = 'privacy-policy',
  TERMS_CONDITIONS = 'terms-conditions',
  ABOUT_US = 'about-us'
}

export type ContentPageTypeValue = ContentPageType.PRIVACY_POLICY | ContentPageType.TERMS_CONDITIONS | ContentPageType.ABOUT_US;