// DTO para la carga de post
export interface PostLoad {
  title: string;
  category: string;
  state: string;
  copete_text: string;
  body_text: string;
  pre_title: string | null;
  photo_new: string | null;
  x_body: string | undefined;
  fb_body: string | undefined;
}
