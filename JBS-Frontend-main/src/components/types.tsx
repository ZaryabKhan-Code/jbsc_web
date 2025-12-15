export interface Blog {
    _id: string;
    title: string;
    image: string;
    createdAt: string;
    category_id: string;
    meta_description?: string;
    description?: string;
    post_categories: {
      _id: string;
      name: string;
    };
    tags?: string[];
  }

  export interface News {
    _id: string;
    title: string;
    image: string;
    createdAt: string;
    category_id: string;
    meta_description?: string;
    description?: string;
    post_categories: {
      _id: string;
      name: string;
    };
    tags?: string[];
  }
  
  export interface CaseStudy {
    pdf: string;
    description_03: string;
    description_02: string;
    description2: string;
    _id: string;
    title: string;
    image: string;
    createdAt: string;
    category_id: string;
    meta_description?: string;
    description?: string;
    post_categories: {
      _id: string;
      name: string;
    };
    tags?: string[];
  }