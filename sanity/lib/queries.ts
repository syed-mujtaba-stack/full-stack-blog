import { groq } from "next-sanity";

export const postsQuery = groq`*[_type == "post"] | order(publishedAt desc) {
  _id,
  title,
  slug,
  mainImage,
  publishedAt,
  excerpt,
  author->{
    name,
    image
  },
  categories[]->{
    title
  }
}`;

export const postBySlugQuery = groq`*[_type == "post" && slug.current == $slug][0] {
  _id,
  title,
  slug,
  mainImage,
  publishedAt,
  body,
  author->{
    name,
    image,
    bio
  },
  categories[]->{
    title
  }
}`;

export const categoriesQuery = groq`*[_type == "category"] {
  _id,
  title
}`;

export const searchPostsQuery = groq`*[_type == "post" && (title match $searchQuery || categories[]->title match $searchQuery)] | order(publishedAt desc) {
  _id,
  title,
  slug,
  publishedAt
}`;
