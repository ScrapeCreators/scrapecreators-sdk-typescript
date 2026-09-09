import {
  ScrapeCreators,
  type GetV2InstagramUserPostsParams,
  type GetV2InstagramUserPostsResponse,
  type PostV1RedditPostCommentsParams,
} from "../src/index.js";

const client = new ScrapeCreators({ apiKey: "test" });
client.getV2InstagramUserPosts({ handle: "instagram", trim: true });
client.postV1RedditPostComments({ url: "https://reddit.com/r/test/comments/1" });

// @ts-expect-error handle is required
client.getV2InstagramUserPosts({});
// @ts-expect-error trim must be boolean
client.getV2InstagramUserPosts({ handle: "instagram", trim: "true" });
// @ts-expect-error url is required
const invalidPost: PostV1RedditPostCommentsParams = {};
void invalidPost;

type Assert<T extends true> = T;
type IsExactly<T, Expected> =
  (<G>() => G extends T ? 1 : 2) extends
  (<G>() => G extends Expected ? 1 : 2) ? true : false;

type CaptionUserPk = NonNullable<
  NonNullable<
    NonNullable<GetV2InstagramUserPostsResponse["items"]>[number]["caption"]
  >["user"]
>["pk"];
type _CaptionPkIsStringOrUndefined = Assert<IsExactly<CaptionUserPk, string | undefined>>;
type _HandleIsString = Assert<IsExactly<GetV2InstagramUserPostsParams["handle"], string>>;
