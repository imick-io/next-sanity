import { groq } from "next-sanity";
import { imageQuery } from "../../shared/image";

// @sanity-typegen-ignore
export const blog1Query = groq`
  _type == "blog-1" => {
    _type,
    _key,
    padding,
    gridColumns,
    posts[]->{
      _id,
      _createdAt,
      title,
      slug,
      excerpt,
      image{
        ${imageQuery}
      },
      categories[]->{
        _id,
        title,
      },
      author->{
        _id,
        name,
        image{
          ${imageQuery}
        }
      }
    },
  }
`;
