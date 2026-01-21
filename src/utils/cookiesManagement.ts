import { getCookie, hasCookie, setCookie, deleteCookie } from "cookies-next";
import { TOKEN_KEY_COOKIE } from "@/utils/constants";

export const getUserData = async () => {
  const cookieDetail = getCookie(TOKEN_KEY_COOKIE) ?? ""
  // if (hasCookie(TOKEN_KEY_COOKIE)) {
  //   const cookieDetail = JSON.parse(getCookie(TOKEN_KEY_COOKIE) ?? "");
  //   return cookieDetail;
  // }
return cookieDetail;
  return cookieDetail;
};
