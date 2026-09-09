// This file is generated from openapi/openapi.json. Do not edit it directly.

import { BaseClient, type RequestOptions } from "./client.js";

export type GetV1TiktokProfileParams = {
  "handle"?: string;
  "user_id"?: string;
  "cache_max_age"?: "1d" | "3d" | "7d" | "14d" | "30d";
};

export type GetV1TiktokProfileResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "user"?: {
  "id"?: string;
  "shortId"?: string;
  "uniqueId"?: string;
  "nickname"?: string;
  "avatarLarger"?: string;
  "avatarMedium"?: string;
  "avatarThumb"?: string;
  "signature"?: string;
  "createTime"?: number;
  "verified"?: boolean;
  "secUid"?: string;
  "ftc"?: boolean;
  "relation"?: number;
  "openFavorite"?: boolean;
  "bioLink"?: {
  "link"?: string;
  "risk"?: number;
  [key: string]: unknown;
};
  "commentSetting"?: number;
  "commerceUserInfo"?: {
  "commerceUser"?: boolean;
  [key: string]: unknown;
};
  "duetSetting"?: number;
  "stitchSetting"?: number;
  "privateAccount"?: boolean;
  "secret"?: boolean;
  "isADVirtual"?: boolean;
  "roomId"?: string;
  "uniqueIdModifyTime"?: number;
  "ttSeller"?: boolean;
  "downloadSetting"?: number;
  "profileTab"?: {
  "showMusicTab"?: boolean;
  "showQuestionTab"?: boolean;
  "showPlayListTab"?: boolean;
  [key: string]: unknown;
};
  "followingVisibility"?: number;
  "recommendReason"?: string;
  "nowInvitationCardUrl"?: string;
  "nickNameModifyTime"?: number;
  "isEmbedBanned"?: boolean;
  "canExpPlaylist"?: boolean;
  "profileEmbedPermission"?: number;
  "language"?: string;
  "eventList"?: Array<unknown>;
  "suggestAccountBind"?: boolean;
  "isOrganization"?: number;
  [key: string]: unknown;
};
  "stats"?: {
  "followerCount"?: number;
  "followingCount"?: number;
  "heart"?: number;
  "heartCount"?: number;
  "videoCount"?: number;
  "diggCount"?: number;
  "friendCount"?: number;
  [key: string]: unknown;
};
  "itemList"?: Array<unknown>;
  [key: string]: unknown;
};

export type GetV1TiktokProfileRegionParams = {
  "handle": string;
};

export type GetV1TiktokProfileRegionResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "credits"?: number;
  "handle"?: string;
  "profile_url"?: string;
  "region"?: string;
  [key: string]: unknown;
};

export type GetV1TiktokUserAudienceParams = {
  "handle": string;
};

export type GetV1TiktokUserAudienceResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "audienceLocations"?: Array<{
  "country"?: string;
  "countryCode"?: string;
  "count"?: number;
  "percentage"?: string;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};

export type GetV1TiktokCollectionVideosParams = {
  "url": string;
  "cursor"?: string;
};

export type GetV1TiktokCollectionVideosResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "collection_id"?: string;
  "has_more"?: boolean;
  "max_cursor"?: string;
  "status_code"?: number;
  "status_msg"?: string;
  "videos"?: Array<{
  "AIGCDescription"?: string;
  "CategoryType"?: number;
  "IsHDBitrate"?: boolean;
  "ShowAIGC"?: boolean;
  "anchors"?: Array<{
  "description"?: string;
  "type"?: number;
  [key: string]: unknown;
}>;
  "author"?: {
  "id"?: string;
  "uniqueId"?: string;
  "nickname"?: string;
  [key: string]: unknown;
};
  "createTime"?: number;
  "desc"?: string;
  "id"?: string;
  "stats"?: {
  "collectCount"?: number;
  "commentCount"?: number;
  "diggCount"?: number;
  "playCount"?: number;
  "shareCount"?: number;
  [key: string]: unknown;
};
  "video"?: {
  "duration"?: number;
  "height"?: number;
  "width"?: number;
  "cover"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};

export type GetV3TiktokProfileVideosParams = {
  "handle": string;
  "user_id"?: string;
  "sort_by"?: "latest" | "popular";
  "max_cursor"?: string;
  "region"?: string;
  "trim"?: boolean;
};

export type GetV3TiktokProfileVideosResponse = ({
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "aweme_list"?: Array<{
  "added_sound_music_info"?: {
  "album"?: string;
  "allow_offline_music_to_detail_page"?: boolean;
  "artists"?: Array<unknown>;
  "audition_duration"?: number;
  "author"?: string;
  "author_deleted"?: boolean;
  "author_position"?: unknown;
  "avatar_medium"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "avatar_thumb"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "binded_challenge_id"?: number;
  "can_be_stitched"?: boolean;
  "can_not_reuse"?: boolean;
  "collect_stat"?: number;
  "commercial_right_type"?: number;
  "cover_large"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "cover_medium"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "cover_thumb"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "create_time"?: number;
  "dmv_auto_show"?: boolean;
  "duration"?: number;
  "duration_high_precision"?: {
  "audition_duration_precision"?: number;
  "duration_precision"?: number;
  "shoot_duration_precision"?: number;
  "video_duration_precision"?: number;
  [key: string]: unknown;
};
  "external_song_info"?: Array<unknown>;
  "extra"?: string;
  "has_commerce_right"?: boolean;
  "id"?: number;
  "id_str"?: string;
  "is_audio_url_with_cookie"?: boolean;
  "is_author_artist"?: boolean;
  "is_commerce_music"?: boolean;
  "is_matched_metadata"?: boolean;
  "is_original"?: boolean;
  "is_original_sound"?: boolean;
  "is_pgc"?: boolean;
  "is_play_music"?: boolean;
  "is_shooting_allow"?: boolean;
  "log_extra"?: string;
  "lyric_short_position"?: unknown;
  "meme_song_info"?: {
  [key: string]: unknown;
};
  "mid"?: string;
  "multi_bit_rate_play_info"?: unknown;
  "mute_share"?: boolean;
  "offline_desc"?: string;
  "owner_handle"?: string;
  "owner_id"?: string;
  "owner_nickname"?: string;
  "play_url"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "position"?: unknown;
  "prevent_download"?: boolean;
  "preview_end_time"?: number;
  "preview_start_time"?: number;
  "recommend_status"?: number;
  "search_highlight"?: unknown;
  "sec_uid"?: string;
  "shoot_duration"?: number;
  "source_platform"?: number;
  "status"?: number;
  "tag_list"?: unknown;
  "title"?: string;
  "tt_to_dsp_song_infos"?: unknown;
  "uncert_artists"?: unknown;
  "user_count"?: number;
  "video_duration"?: number;
  [key: string]: unknown;
};
  "aigc_info"?: {
  "aigc_label_type"?: number;
  "created_by_ai"?: boolean;
  [key: string]: unknown;
};
  "anchors"?: unknown;
  "anchors_extras"?: string;
  "animated_image_info"?: {
  "effect"?: number;
  "type"?: number;
  [key: string]: unknown;
};
  "author"?: {
  "accept_private_policy"?: boolean;
  "account_labels"?: unknown;
  "account_region"?: string;
  "ad_cover_url"?: unknown;
  "advance_feature_item_order"?: unknown;
  "advanced_feature_info"?: unknown;
  "apple_account"?: number;
  "authority_status"?: number;
  "avatar_168x168"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "avatar_300x300"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "avatar_larger"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "avatar_medium"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "avatar_meta_info_list"?: Array<({
  "avatar_category"?: number;
  "avatar_meta_info"?: {
  [key: string]: unknown;
};
  [key: string]: unknown;
}) | ({
  "avatar_category"?: number;
  "avatar_meta_info"?: {
  "avatar_source"?: number;
  [key: string]: unknown;
};
  [key: string]: unknown;
})>;
  "avatar_thumb"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "avatar_uri"?: string;
  "aweme_count"?: number;
  "bind_phone"?: string;
  "bold_fields"?: unknown;
  "can_message_follow_status_list"?: Array<number>;
  "can_set_geofencing"?: unknown;
  "cha_list"?: unknown;
  "comment_filter_status"?: number;
  "comment_setting"?: number;
  "commerce_user_level"?: number;
  "cover_url"?: Array<unknown>;
  "create_time"?: number;
  "custom_verify"?: string;
  "cv_level"?: string;
  "download_prompt_ts"?: number;
  "download_setting"?: number;
  "duet_setting"?: number;
  "enabled_filter_all_comments"?: boolean;
  "enterprise_verify_reason"?: string;
  "events"?: unknown;
  "fake_data_info"?: {
  [key: string]: unknown;
};
  "favoriting_count"?: number;
  "fb_expire_time"?: number;
  "follow_status"?: number;
  "follower_count"?: number;
  "follower_status"?: number;
  "followers_detail"?: unknown;
  "following_count"?: number;
  "friends_status"?: number;
  "geofencing"?: unknown;
  "google_account"?: string;
  "has_email"?: boolean;
  "has_facebook_token"?: boolean;
  "has_insights"?: boolean;
  "has_orders"?: boolean;
  "has_twitter_token"?: boolean;
  "has_youtube_token"?: boolean;
  "hide_search"?: boolean;
  "homepage_bottom_toast"?: unknown;
  "ins_id"?: string;
  "is_ad_fake"?: boolean;
  "is_block"?: boolean;
  "is_discipline_member"?: boolean;
  "is_mute"?: number;
  "is_mute_lives"?: number;
  "is_mute_non_story_post"?: number;
  "is_mute_story"?: number;
  "is_phone_binded"?: boolean;
  "is_star"?: boolean;
  "item_list"?: unknown;
  "language"?: string;
  "live_agreement"?: number;
  "live_commerce"?: boolean;
  "live_verify"?: number;
  "mention_status"?: number;
  "mutual_relation_avatars"?: unknown;
  "need_points"?: unknown;
  "need_recommend"?: number;
  "nickname"?: string;
  "original_musician"?: {
  "digg_count"?: number;
  "music_count"?: number;
  "music_used_count"?: number;
  "new_release_clip_ids"?: unknown;
  [key: string]: unknown;
};
  "platform_sync_info"?: unknown;
  "prevent_download"?: boolean;
  "react_setting"?: number;
  "region"?: string;
  "relative_users"?: unknown;
  "reply_with_video_flag"?: number;
  "room_id"?: number;
  "search_highlight"?: unknown;
  "sec_uid"?: string;
  "secret"?: number;
  "share_info"?: {
  "now_invitation_card_image_urls"?: unknown;
  "share_desc"?: string;
  "share_desc_info"?: string;
  "share_qrcode_url"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<unknown>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "share_title"?: string;
  "share_title_myself"?: string;
  "share_title_other"?: string;
  "share_url"?: string;
  [key: string]: unknown;
};
  "share_qrcode_uri"?: string;
  "shield_comment_notice"?: number;
  "shield_digg_notice"?: number;
  "shield_edit_field_info"?: unknown;
  "shield_follow_notice"?: number;
  "short_id"?: string;
  "show_image_bubble"?: boolean;
  "signature"?: string;
  "special_account"?: {
  "special_account_list"?: unknown;
  [key: string]: unknown;
};
  "special_lock"?: number;
  "status"?: number;
  "stitch_setting"?: number;
  "total_favorited"?: number;
  "tw_expire_time"?: number;
  "twitter_id"?: string;
  "twitter_name"?: string;
  "type_label"?: unknown;
  "uid"?: string;
  "unique_id"?: string;
  "unique_id_modify_time"?: number;
  "user_canceled"?: boolean;
  "user_mode"?: number;
  "user_now_pack_info"?: {
  [key: string]: unknown;
};
  "user_period"?: number;
  "user_profile_guide"?: unknown;
  "user_rate"?: number;
  "user_spark_info"?: {
  [key: string]: unknown;
};
  "user_tags"?: unknown;
  "verification_type"?: number;
  "verify_info"?: string;
  "video_icon"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<unknown>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "white_cover_url"?: unknown;
  "with_commerce_entry"?: boolean;
  "with_shop_entry"?: boolean;
  "youtube_channel_id"?: string;
  "youtube_channel_title"?: string;
  "youtube_expire_time"?: number;
  [key: string]: unknown;
};
  "author_user_id"?: number;
  "aweme_acl"?: {
  "download_general"?: {
  "code"?: number;
  "mute"?: boolean;
  "show_type"?: number;
  "transcode"?: number;
  [key: string]: unknown;
};
  "download_mask_panel"?: {
  "code"?: number;
  "mute"?: boolean;
  "show_type"?: number;
  "transcode"?: number;
  [key: string]: unknown;
};
  "platform_list"?: unknown;
  "press_action_list"?: unknown;
  "share_action_list"?: unknown;
  "share_general"?: {
  "code"?: number;
  "mute"?: boolean;
  "show_type"?: number;
  "transcode"?: number;
  [key: string]: unknown;
};
  "share_list_status"?: number;
  [key: string]: unknown;
};
  "aweme_id"?: string;
  "aweme_type"?: number;
  "banners"?: Array<{
  "key"?: {
  "component_key"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
}>;
  "behind_the_song_music_ids"?: unknown;
  "behind_the_song_video_music_ids"?: unknown;
  "bodydance_score"?: number;
  "branded_content_accounts"?: unknown;
  "c2pa_info"?: {
  "aigc_src"?: string;
  "dedup_err"?: string;
  "dedup_src"?: string;
  "first_aigc_src"?: string;
  "first_src"?: string;
  "is_capcut"?: boolean;
  "is_tiktok"?: boolean;
  "last_aigc_src"?: string;
  "last_src"?: string;
  "total_audio"?: number;
  "total_err"?: number;
  "total_img"?: number;
  "total_src"?: number;
  "total_vid"?: number;
  "upload_dur"?: number;
  [key: string]: unknown;
};
  "cc_template_info"?: {
  "author_name"?: string;
  "clip_count"?: number;
  "desc"?: string;
  "duration_milliseconds"?: number;
  "related_music_id"?: string;
  "template_id"?: string;
  [key: string]: unknown;
};
  "cha_list"?: unknown;
  "challenge_position"?: unknown;
  "cmt_swt"?: boolean;
  "collect_stat"?: number;
  "comment_config"?: {
  "comment_panel_show_tab_config"?: unknown;
  "emoji_recommend_list"?: unknown;
  "long_press_recommend_list"?: unknown;
  "preload"?: {
  "preds"?: string;
  [key: string]: unknown;
};
  "quick_comment"?: {
  "enabled"?: boolean;
  [key: string]: unknown;
};
  "quick_comment_emoji_recommend_list"?: unknown;
  [key: string]: unknown;
};
  "comment_topbar_info"?: unknown;
  "commerce_config_data"?: unknown;
  "commerce_info"?: {
  "adv_promotable"?: boolean;
  "auction_ad_invited"?: boolean;
  "branded_content_type"?: number;
  "organic_log_extra"?: string;
  "with_comment_filter_words"?: boolean;
  [key: string]: unknown;
};
  "content_desc"?: string;
  "content_desc_extra"?: Array<unknown>;
  "content_model"?: {
  "custom_biz"?: {
  "aweme_trace"?: string;
  [key: string]: unknown;
};
  "standard_biz"?: {
  "creator_analytics"?: {
  "creator_analytics_entrance_status"?: number;
  [key: string]: unknown;
};
  "e_commerce"?: {
  "ttec_content_tag"?: {
  "recommendation_tag_consumer_str"?: string;
  "recommendation_tag_creator_str"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "local_alliance_info"?: {
  "alliance_item_label_text"?: string;
  "alliance_item_label_type"?: number;
  [key: string]: unknown;
};
  "tts_voice_info"?: {
  "tts_voice_attr"?: string;
  "tts_voice_reuse_params"?: string;
  [key: string]: unknown;
};
  "vc_filter_info"?: {
  "vc_filter_attr"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "content_original_type"?: number;
  "content_size_type"?: number;
  "content_type"?: string;
  "cover_labels"?: unknown;
  "create_time"?: number;
  "creation_info"?: {
  "creation_used_functions"?: Array<string>;
  [key: string]: unknown;
};
  "desc"?: string;
  "desc_language"?: string;
  "disable_search_trending_bar"?: boolean;
  "distance"?: string;
  "distribute_type"?: number;
  "follow_up_item_id_groups"?: string;
  "follow_up_publish_from_id"?: number;
  "geofencing"?: unknown;
  "geofencing_regions"?: unknown;
  "green_screen_materials"?: unknown;
  "group_id"?: string;
  "group_id_list"?: {
  "GroupdIdList0"?: Array<number>;
  "GroupdIdList1"?: Array<number>;
  [key: string]: unknown;
};
  "has_danmaku"?: boolean;
  "has_promote_entry"?: number;
  "has_vs_entry"?: boolean;
  "have_dashboard"?: boolean;
  "hybrid_label"?: unknown;
  "image_infos"?: unknown;
  "interact_permission"?: {
  "allow_adding_as_post"?: {
  "status"?: number;
  [key: string]: unknown;
};
  "allow_adding_to_story"?: number;
  "allow_create_sticker"?: {
  "status"?: number;
  [key: string]: unknown;
};
  "allow_story_switch_to_post"?: {
  [key: string]: unknown;
};
  "duet"?: number;
  "duet_privacy_setting"?: number;
  "stitch"?: number;
  "stitch_privacy_setting"?: number;
  "upvote"?: number;
  [key: string]: unknown;
};
  "interaction_stickers"?: unknown;
  "is_ads"?: boolean;
  "is_description_translatable"?: boolean;
  "is_hash_tag"?: number;
  "is_nff_or_nr"?: boolean;
  "is_on_this_day"?: number;
  "is_pgcshow"?: boolean;
  "is_preview"?: number;
  "is_relieve"?: boolean;
  "is_text_sticker_translatable"?: boolean;
  "is_title_translatable"?: boolean;
  "is_top"?: number;
  "is_vr"?: boolean;
  "item_comment_settings"?: number;
  "item_duet"?: number;
  "item_react"?: number;
  "item_stitch"?: number;
  "label_top"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "label_top_text"?: unknown;
  "long_video"?: unknown;
  "main_arch_common"?: string;
  "mask_infos"?: Array<unknown>;
  "meme_reg_info"?: {
  [key: string]: unknown;
};
  "misc_info"?: string;
  "muf_comment_info_v2"?: unknown;
  "music"?: {
  "album"?: string;
  "allow_offline_music_to_detail_page"?: boolean;
  "artists"?: Array<unknown>;
  "audition_duration"?: number;
  "author"?: string;
  "author_deleted"?: boolean;
  "author_position"?: unknown;
  "avatar_medium"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "avatar_thumb"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "binded_challenge_id"?: number;
  "can_be_stitched"?: boolean;
  "can_not_reuse"?: boolean;
  "collect_stat"?: number;
  "commercial_right_type"?: number;
  "cover_large"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "cover_medium"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "cover_thumb"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "create_time"?: number;
  "dmv_auto_show"?: boolean;
  "duration"?: number;
  "duration_high_precision"?: {
  "audition_duration_precision"?: number;
  "duration_precision"?: number;
  "shoot_duration_precision"?: number;
  "video_duration_precision"?: number;
  [key: string]: unknown;
};
  "external_song_info"?: Array<unknown>;
  "extra"?: string;
  "has_commerce_right"?: boolean;
  "id"?: number;
  "id_str"?: string;
  "is_audio_url_with_cookie"?: boolean;
  "is_author_artist"?: boolean;
  "is_commerce_music"?: boolean;
  "is_matched_metadata"?: boolean;
  "is_original"?: boolean;
  "is_original_sound"?: boolean;
  "is_pgc"?: boolean;
  "is_play_music"?: boolean;
  "is_shooting_allow"?: boolean;
  "log_extra"?: string;
  "lyric_short_position"?: unknown;
  "meme_song_info"?: {
  [key: string]: unknown;
};
  "mid"?: string;
  "multi_bit_rate_play_info"?: unknown;
  "mute_share"?: boolean;
  "offline_desc"?: string;
  "owner_handle"?: string;
  "owner_id"?: string;
  "owner_nickname"?: string;
  "play_url"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "position"?: unknown;
  "prevent_download"?: boolean;
  "preview_end_time"?: number;
  "preview_start_time"?: number;
  "recommend_status"?: number;
  "search_highlight"?: unknown;
  "sec_uid"?: string;
  "shoot_duration"?: number;
  "source_platform"?: number;
  "status"?: number;
  "tag_list"?: unknown;
  "title"?: string;
  "tt_to_dsp_song_infos"?: unknown;
  "uncert_artists"?: unknown;
  "user_count"?: number;
  "video_duration"?: number;
  [key: string]: unknown;
};
  "music_begin_time_in_ms"?: number;
  "music_end_time_in_ms"?: number;
  "music_selected_from"?: string;
  "music_title_style"?: number;
  "music_volume"?: string;
  "need_trim_step"?: boolean;
  "need_vs_entry"?: boolean;
  "nickname_position"?: unknown;
  "no_selected_music"?: boolean;
  "operator_boost_info"?: unknown;
  "origin_comment_ids"?: unknown;
  "origin_volume"?: string;
  "original_client_text"?: {
  "markup_text"?: string;
  "text_extra"?: unknown;
  [key: string]: unknown;
};
  "picked_users"?: Array<unknown>;
  "playlist_blocked"?: boolean;
  "playlist_info"?: {
  "index"?: number;
  "item_total"?: number;
  "mix_id"?: string;
  "name"?: string;
  [key: string]: unknown;
};
  "poi_re_tag_signal"?: number;
  "position"?: unknown;
  "prevent_download"?: boolean;
  "products_info"?: unknown;
  "promote_capcut_toggle"?: number;
  "promote_icon_text"?: string;
  "promote_toast"?: string;
  "promote_toast_key"?: string;
  "question_list"?: unknown;
  "quick_reply_emojis"?: Array<string>;
  "rate"?: number;
  "reference_tts_voice_ids"?: unknown;
  "reference_voice_filter_ids"?: unknown;
  "region"?: string;
  "risk_infos"?: {
  "content"?: string;
  "risk_sink"?: boolean;
  "type"?: number;
  "vote"?: boolean;
  "warn"?: boolean;
  [key: string]: unknown;
};
  "search_highlight"?: unknown;
  "share_info"?: {
  "bool_persist"?: number;
  "now_invitation_card_image_urls"?: unknown;
  "share_desc"?: string;
  "share_desc_info"?: string;
  "share_link_desc"?: string;
  "share_quote"?: string;
  "share_signature_desc"?: string;
  "share_signature_url"?: string;
  "share_title"?: string;
  "share_title_myself"?: string;
  "share_title_other"?: string;
  "share_url"?: string;
  "whatsapp_desc"?: string;
  [key: string]: unknown;
};
  "share_url"?: string;
  "shoot_tab_name"?: string;
  "social_interaction_blob"?: {
  "auxiliary_model_content"?: string;
  [key: string]: unknown;
};
  "solaria_profile"?: {
  "profile"?: string;
  [key: string]: unknown;
};
  "sort_label"?: string;
  "standard_component_info"?: {
  "banner_enabled"?: boolean;
  [key: string]: unknown;
};
  "statistics"?: {
  "aweme_id"?: string;
  "collect_count"?: number;
  "comment_count"?: number;
  "digg_count"?: number;
  "download_count"?: number;
  "forward_count"?: number;
  "lose_comment_count"?: number;
  "lose_count"?: number;
  "play_count"?: number;
  "repost_count"?: number;
  "share_count"?: number;
  "whatsapp_share_count"?: number;
  [key: string]: unknown;
};
  "status"?: {
  "allow_comment"?: boolean;
  "allow_share"?: boolean;
  "aweme_id"?: string;
  "download_status"?: number;
  "in_reviewing"?: boolean;
  "is_delete"?: boolean;
  "is_prohibited"?: boolean;
  "private_status"?: number;
  "review_result"?: {
  "review_status"?: number;
  [key: string]: unknown;
};
  "reviewed"?: number;
  "self_see"?: boolean;
  [key: string]: unknown;
};
  "support_danmaku"?: boolean;
  "text_extra"?: Array<unknown>;
  "text_sticker_major_lang"?: string;
  "title_language"?: string;
  "ttec_suggest_words"?: {
  "ttec_suggest_words"?: unknown;
  [key: string]: unknown;
};
  "tts_voice_ids"?: unknown;
  "ttt_product_recall_type"?: number;
  "uniqid_position"?: unknown;
  "upvote_info"?: {
  "friends_recall_info"?: string;
  "repost_initiate_score"?: number;
  "user_upvoted"?: boolean;
  [key: string]: unknown;
};
  "upvote_preload"?: {
  "need_pull_upvote_info"?: boolean;
  [key: string]: unknown;
};
  "used_full_song"?: boolean;
  "user_digged"?: number;
  "video"?: {
  "CoverTsp"?: number;
  "ai_dynamic_cover"?: {
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  [key: string]: unknown;
};
  "ai_dynamic_cover_bak"?: {
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  [key: string]: unknown;
};
  "animated_cover"?: {
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  [key: string]: unknown;
};
  "big_thumbs"?: Array<{
  "duration"?: number;
  "fext"?: string;
  "img_num"?: number;
  "img_uris"?: Array<string>;
  "img_url"?: string;
  "img_urls"?: Array<string>;
  "img_x_len"?: number;
  "img_x_size"?: number;
  "img_y_len"?: number;
  "img_y_size"?: number;
  "interval"?: number;
  "uri"?: string;
  [key: string]: unknown;
}>;
  "bit_rate"?: Array<{
  "HDR_bit"?: string;
  "HDR_type"?: string;
  "bit_rate"?: number;
  "dub_infos"?: unknown;
  "fps"?: number;
  "gear_name"?: string;
  "is_bytevc1"?: number;
  "play_addr"?: {
  "data_size"?: number;
  "file_cs"?: string;
  "file_hash"?: string;
  "height"?: number;
  "uri"?: string;
  "url_key"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "quality_type"?: number;
  "video_extra"?: string;
  [key: string]: unknown;
}>;
  "bit_rate_audio"?: Array<unknown>;
  "cdn_url_expired"?: number;
  "cla_info"?: {
  "caption_infos"?: Array<{
  "caption_format"?: string;
  "caption_length"?: number;
  "cla_subtitle_id"?: number;
  "complaint_id"?: number;
  "expire"?: number;
  "is_auto_generated"?: boolean;
  "is_original_caption"?: boolean;
  "lang"?: string;
  "language_code"?: string;
  "language_id"?: number;
  "source_tag"?: string;
  "sub_id"?: number;
  "sub_version"?: string;
  "subtitle_type"?: number;
  "translation_type"?: number;
  "translator_id"?: number;
  "url"?: string;
  "url_list"?: Array<string>;
  "variant"?: string;
  [key: string]: unknown;
}>;
  "captions_type"?: number;
  "creator_edited_caption_id"?: number;
  "enable_auto_caption"?: number;
  "has_original_audio"?: number;
  "hide_original_caption"?: boolean;
  "no_caption_reason"?: number;
  "original_language_info"?: {
  "can_translate_realtime"?: boolean;
  "can_translate_realtime_skip_translation_lang_check"?: boolean;
  "first_subtitle_time"?: number;
  "is_burnin_caption"?: boolean;
  "lang"?: string;
  "language_code"?: string;
  "language_id"?: number;
  "original_caption_type"?: number;
  [key: string]: unknown;
};
  "vertical_positions"?: unknown;
  [key: string]: unknown;
};
  "cover"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "cover_is_custom"?: boolean;
  "download_addr"?: {
  "data_size"?: number;
  "file_cs"?: string;
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "download_no_watermark_addr"?: {
  "data_size"?: number;
  "file_cs"?: string;
  "file_hash"?: string;
  "height"?: number;
  "uri"?: string;
  "url_key"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "duration"?: number;
  "dynamic_cover"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "has_watermark"?: boolean;
  "height"?: number;
  "is_bytevc1"?: number;
  "is_callback"?: boolean;
  "is_long_video"?: number;
  "meta"?: string;
  "misc_download_addrs"?: string;
  "need_set_token"?: boolean;
  "origin_cover"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "play_addr"?: {
  "data_size"?: number;
  "file_cs"?: string;
  "file_hash"?: string;
  "height"?: number;
  "uri"?: string;
  "url_key"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "ratio"?: string;
  "source_HDR_type"?: number;
  "tags"?: unknown;
  "video_model"?: string;
  "width"?: number;
  [key: string]: unknown;
};
  "video_control"?: {
  "allow_download"?: boolean;
  "allow_duet"?: boolean;
  "allow_dynamic_wallpaper"?: boolean;
  "allow_music"?: boolean;
  "allow_react"?: boolean;
  "allow_stitch"?: boolean;
  "draft_progress_bar"?: number;
  "prevent_download_type"?: number;
  "share_type"?: number;
  "show_progress_bar"?: number;
  "timer_status"?: number;
  [key: string]: unknown;
};
  "video_labels"?: Array<unknown>;
  "video_text"?: Array<unknown>;
  "visual_search_info"?: {
  [key: string]: unknown;
};
  "voice_filter_ids"?: unknown;
  "with_promotional_music"?: boolean;
  "without_watermark"?: boolean;
  "is_ad"?: boolean;
  "is_eligible_for_commission"?: boolean;
  "is_paid_partnership"?: boolean;
  "create_time_utc"?: string;
  "url"?: string;
  "shop_product_url"?: string;
  [key: string]: unknown;
}>;
  "extra"?: {
  "fatal_item_ids"?: Array<unknown>;
  "logid"?: string;
  "now"?: number;
  [key: string]: unknown;
};
  "has_locate_item"?: boolean;
  "has_more"?: number;
  "log_pb"?: {
  "impr_id"?: string;
  [key: string]: unknown;
};
  "max_cursor"?: number;
  "min_cursor"?: number;
  "status_code"?: number;
  "status_msg"?: string;
  [key: string]: unknown;
}) | ({
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "aweme_list"?: Array<{
  "aweme_id"?: string;
  "desc"?: string;
  "desc_language"?: string;
  "region"?: string;
  "statistics"?: {
  "aweme_id"?: string;
  "collect_count"?: number;
  "comment_count"?: number;
  "digg_count"?: number;
  "download_count"?: number;
  "forward_count"?: number;
  "lose_comment_count"?: number;
  "lose_count"?: number;
  "play_count"?: number;
  "repost_count"?: number;
  "share_count"?: number;
  "whatsapp_share_count"?: number;
  [key: string]: unknown;
};
  "video"?: {
  "CoverTsp"?: number;
  "ai_dynamic_cover"?: {
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  [key: string]: unknown;
};
  "ai_dynamic_cover_bak"?: {
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  [key: string]: unknown;
};
  "animated_cover"?: {
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  [key: string]: unknown;
};
  "big_thumbs"?: Array<{
  "duration"?: number;
  "fext"?: string;
  "img_num"?: number;
  "img_uris"?: Array<string>;
  "img_url"?: string;
  "img_urls"?: Array<string>;
  "img_x_len"?: number;
  "img_x_size"?: number;
  "img_y_len"?: number;
  "img_y_size"?: number;
  "interval"?: number;
  "uri"?: string;
  [key: string]: unknown;
}>;
  "bit_rate"?: Array<{
  "HDR_bit"?: string;
  "HDR_type"?: string;
  "bit_rate"?: number;
  "dub_infos"?: unknown;
  "fid_profile_labels"?: string;
  "fps"?: number;
  "gear_name"?: string;
  "is_bytevc1"?: number;
  "play_addr"?: {
  "data_size"?: number;
  "file_cs"?: string;
  "file_hash"?: string;
  "height"?: number;
  "uri"?: string;
  "url_key"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "quality_type"?: number;
  "video_extra"?: string;
  [key: string]: unknown;
}>;
  "bit_rate_audio"?: Array<unknown>;
  "cdn_url_expired"?: number;
  "cla_info"?: {
  "caption_infos"?: Array<{
  "caption_format"?: string;
  "caption_length"?: number;
  "cla_subtitle_id"?: number;
  "complaint_id"?: number;
  "expire"?: number;
  "is_auto_generated"?: boolean;
  "is_original_caption"?: boolean;
  "lang"?: string;
  "language_code"?: string;
  "language_id"?: number;
  "source_tag"?: string;
  "sub_id"?: number;
  "sub_version"?: string;
  "subtitle_type"?: number;
  "translation_type"?: number;
  "translator_id"?: number;
  "url"?: string;
  "url_list"?: Array<string>;
  "variant"?: string;
  [key: string]: unknown;
}>;
  "captions_type"?: number;
  "creator_edited_caption_id"?: number;
  "enable_auto_caption"?: number;
  "has_original_audio"?: number;
  "hide_original_caption"?: boolean;
  "no_caption_reason"?: number;
  "original_language_info"?: {
  "can_translate_realtime"?: boolean;
  "can_translate_realtime_skip_translation_lang_check"?: boolean;
  "first_subtitle_time"?: number;
  "is_burnin_caption"?: boolean;
  "lang"?: string;
  "language_code"?: string;
  "language_id"?: number;
  "original_caption_type"?: number;
  [key: string]: unknown;
};
  "vertical_positions"?: unknown;
  [key: string]: unknown;
};
  "cover"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "cover_is_custom"?: boolean;
  "did_profile_labels"?: string;
  "download_addr"?: {
  "data_size"?: number;
  "file_cs"?: string;
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "download_no_watermark_addr"?: {
  "data_size"?: number;
  "file_cs"?: string;
  "file_hash"?: string;
  "height"?: number;
  "uri"?: string;
  "url_key"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "duration"?: number;
  "dynamic_cover"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "has_watermark"?: boolean;
  "height"?: number;
  "is_bytevc1"?: number;
  "is_callback"?: boolean;
  "is_long_video"?: number;
  "meta"?: string;
  "misc_download_addrs"?: string;
  "need_set_token"?: boolean;
  "origin_cover"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "play_addr"?: {
  "data_size"?: number;
  "file_cs"?: string;
  "file_hash"?: string;
  "height"?: number;
  "uri"?: string;
  "url_key"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "play_addr_bytevc1"?: {
  "data_size"?: number;
  "file_cs"?: string;
  "file_hash"?: string;
  "height"?: number;
  "uri"?: string;
  "url_key"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "play_addr_h264"?: {
  "data_size"?: number;
  "file_cs"?: string;
  "file_hash"?: string;
  "height"?: number;
  "uri"?: string;
  "url_key"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "ratio"?: string;
  "source_HDR_type"?: number;
  "tags"?: unknown;
  "vid_profile_labels"?: string;
  "video_model"?: string;
  "width"?: number;
  [key: string]: unknown;
};
  "author"?: {
  "accept_private_policy"?: boolean;
  "account_labels"?: unknown;
  "account_region"?: string;
  "ad_cover_url"?: unknown;
  "advance_feature_item_order"?: unknown;
  "advanced_feature_info"?: unknown;
  "apple_account"?: number;
  "authority_status"?: number;
  "avatar_168x168"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "avatar_300x300"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "avatar_larger"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "avatar_medium"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "avatar_meta_info_list"?: Array<({
  "avatar_category"?: number;
  "avatar_meta_info"?: {
  [key: string]: unknown;
};
  [key: string]: unknown;
}) | ({
  "avatar_category"?: number;
  "avatar_meta_info"?: {
  "avatar_source"?: number;
  [key: string]: unknown;
};
  [key: string]: unknown;
})>;
  "avatar_thumb"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "avatar_uri"?: string;
  "aweme_count"?: number;
  "bind_phone"?: string;
  "bold_fields"?: unknown;
  "can_message_follow_status_list"?: Array<number>;
  "can_set_geofencing"?: unknown;
  "cha_list"?: unknown;
  "comment_filter_status"?: number;
  "comment_setting"?: number;
  "commerce_user_level"?: number;
  "cover_url"?: Array<unknown>;
  "create_time"?: number;
  "custom_verify"?: string;
  "cv_level"?: string;
  "download_prompt_ts"?: number;
  "download_setting"?: number;
  "duet_setting"?: number;
  "enabled_filter_all_comments"?: boolean;
  "enterprise_verify_reason"?: string;
  "events"?: unknown;
  "fake_data_info"?: {
  [key: string]: unknown;
};
  "favoriting_count"?: number;
  "fb_expire_time"?: number;
  "follow_status"?: number;
  "follower_count"?: number;
  "follower_status"?: number;
  "followers_detail"?: unknown;
  "following_count"?: number;
  "friends_status"?: number;
  "geofencing"?: unknown;
  "google_account"?: string;
  "has_email"?: boolean;
  "has_facebook_token"?: boolean;
  "has_insights"?: boolean;
  "has_orders"?: boolean;
  "has_twitter_token"?: boolean;
  "has_youtube_token"?: boolean;
  "hide_search"?: boolean;
  "homepage_bottom_toast"?: unknown;
  "ins_id"?: string;
  "is_ad_fake"?: boolean;
  "is_block"?: boolean;
  "is_discipline_member"?: boolean;
  "is_mute"?: number;
  "is_mute_lives"?: number;
  "is_mute_non_story_post"?: number;
  "is_mute_story"?: number;
  "is_phone_binded"?: boolean;
  "is_star"?: boolean;
  "item_list"?: unknown;
  "language"?: string;
  "live_agreement"?: number;
  "live_commerce"?: boolean;
  "live_verify"?: number;
  "mention_status"?: number;
  "mutual_relation_avatars"?: unknown;
  "need_points"?: unknown;
  "need_recommend"?: number;
  "nickname"?: string;
  "original_musician"?: {
  "digg_count"?: number;
  "music_count"?: number;
  "music_used_count"?: number;
  "new_release_clip_ids"?: unknown;
  [key: string]: unknown;
};
  "platform_sync_info"?: unknown;
  "prevent_download"?: boolean;
  "react_setting"?: number;
  "region"?: string;
  "relative_users"?: unknown;
  "reply_with_video_flag"?: number;
  "room_id"?: number;
  "search_highlight"?: unknown;
  "sec_uid"?: string;
  "secret"?: number;
  "share_info"?: {
  "now_invitation_card_image_urls"?: unknown;
  "share_desc"?: string;
  "share_desc_info"?: string;
  "share_qrcode_url"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<unknown>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "share_title"?: string;
  "share_title_myself"?: string;
  "share_title_other"?: string;
  "share_url"?: string;
  [key: string]: unknown;
};
  "share_qrcode_uri"?: string;
  "shield_comment_notice"?: number;
  "shield_digg_notice"?: number;
  "shield_edit_field_info"?: unknown;
  "shield_follow_notice"?: number;
  "short_id"?: string;
  "show_image_bubble"?: boolean;
  "signature"?: string;
  "special_account"?: {
  "special_account_list"?: unknown;
  [key: string]: unknown;
};
  "special_lock"?: number;
  "status"?: number;
  "stitch_setting"?: number;
  "total_favorited"?: number;
  "tw_expire_time"?: number;
  "twitter_id"?: string;
  "twitter_name"?: string;
  "type_label"?: unknown;
  "uid"?: string;
  "unique_id"?: string;
  "unique_id_modify_time"?: number;
  "user_canceled"?: boolean;
  "user_mode"?: number;
  "user_now_pack_info"?: {
  [key: string]: unknown;
};
  "user_period"?: number;
  "user_profile_guide"?: unknown;
  "user_rate"?: number;
  "user_spark_info"?: {
  [key: string]: unknown;
};
  "user_tags"?: unknown;
  "verification_type"?: number;
  "verify_info"?: string;
  "video_icon"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<unknown>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "white_cover_url"?: unknown;
  "with_commerce_entry"?: boolean;
  "with_shop_entry"?: boolean;
  "youtube_channel_id"?: string;
  "youtube_channel_title"?: string;
  "youtube_expire_time"?: number;
  [key: string]: unknown;
};
  "create_time"?: number;
  "is_ad"?: boolean;
  "is_eligible_for_commission"?: boolean;
  "is_paid_partnership"?: boolean;
  "create_time_utc"?: string;
  "url"?: string;
  "shop_product_url"?: string;
  [key: string]: unknown;
}>;
  "max_cursor"?: number;
  [key: string]: unknown;
});

export type GetV2TiktokVideoParams = {
  "url": string;
  "get_transcript"?: boolean;
  "region"?: string;
  "trim"?: boolean;
  "download_media"?: boolean;
  "cache_max_age"?: "1d" | "3d" | "7d" | "14d" | "30d";
};

export type GetV2TiktokVideoResponse = ({
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "aweme_detail"?: {
  "added_sound_music_info"?: {
  "album"?: string;
  "allow_offline_music_to_detail_page"?: boolean;
  "artists"?: Array<unknown>;
  "audition_duration"?: number;
  "author"?: string;
  "author_deleted"?: boolean;
  "author_position"?: unknown;
  "avatar_medium"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "avatar_thumb"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "binded_challenge_id"?: number;
  "can_be_stitched"?: boolean;
  "can_not_reuse"?: boolean;
  "collect_stat"?: number;
  "commercial_right_type"?: number;
  "cover_large"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "cover_medium"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "cover_thumb"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "create_time"?: number;
  "dmv_auto_show"?: boolean;
  "duration"?: number;
  "duration_high_precision"?: {
  "audition_duration_precision"?: number;
  "duration_precision"?: number;
  "shoot_duration_precision"?: number;
  "video_duration_precision"?: number;
  [key: string]: unknown;
};
  "external_song_info"?: Array<unknown>;
  "extra"?: string;
  "has_commerce_right"?: boolean;
  "id"?: number;
  "id_str"?: string;
  "is_audio_url_with_cookie"?: boolean;
  "is_author_artist"?: boolean;
  "is_commerce_music"?: boolean;
  "is_matched_metadata"?: boolean;
  "is_original"?: boolean;
  "is_original_sound"?: boolean;
  "is_pgc"?: boolean;
  "is_play_music"?: boolean;
  "is_shooting_allow"?: boolean;
  "log_extra"?: string;
  "lyric_short_position"?: unknown;
  "meme_song_info"?: {
  [key: string]: unknown;
};
  "mid"?: string;
  "multi_bit_rate_play_info"?: unknown;
  "mute_share"?: boolean;
  "offline_desc"?: string;
  "owner_handle"?: string;
  "owner_id"?: string;
  "owner_nickname"?: string;
  "play_url"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "position"?: unknown;
  "prevent_download"?: boolean;
  "preview_end_time"?: number;
  "preview_start_time"?: number;
  "recommend_status"?: number;
  "search_highlight"?: unknown;
  "sec_uid"?: string;
  "shoot_duration"?: number;
  "source_platform"?: number;
  "status"?: number;
  "tag_list"?: unknown;
  "title"?: string;
  "tt_to_dsp_song_infos"?: Array<unknown>;
  "uncert_artists"?: unknown;
  "user_count"?: number;
  "video_duration"?: number;
  [key: string]: unknown;
};
  "aigc_info"?: {
  "aigc_label_type"?: number;
  "created_by_ai"?: boolean;
  [key: string]: unknown;
};
  "anchors"?: unknown;
  "anchors_extras"?: string;
  "animated_image_info"?: {
  "effect"?: number;
  "type"?: number;
  [key: string]: unknown;
};
  "author"?: {
  "accept_private_policy"?: boolean;
  "account_labels"?: unknown;
  "account_region"?: string;
  "ad_cover_url"?: unknown;
  "advance_feature_item_order"?: unknown;
  "advanced_feature_info"?: unknown;
  "apple_account"?: number;
  "authority_status"?: number;
  "avatar_168x168"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "avatar_300x300"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "avatar_larger"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "avatar_medium"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "avatar_thumb"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "avatar_uri"?: string;
  "aweme_count"?: number;
  "bind_phone"?: string;
  "bold_fields"?: unknown;
  "can_message_follow_status_list"?: Array<number>;
  "can_set_geofencing"?: unknown;
  "cha_list"?: unknown;
  "comment_filter_status"?: number;
  "comment_setting"?: number;
  "commerce_user_level"?: number;
  "cover_url"?: Array<unknown>;
  "create_time"?: number;
  "custom_verify"?: string;
  "cv_level"?: string;
  "download_prompt_ts"?: number;
  "download_setting"?: number;
  "duet_setting"?: number;
  "enabled_filter_all_comments"?: boolean;
  "enterprise_verify_reason"?: string;
  "events"?: unknown;
  "fake_data_info"?: {
  [key: string]: unknown;
};
  "favoriting_count"?: number;
  "fb_expire_time"?: number;
  "follow_status"?: number;
  "follower_count"?: number;
  "follower_status"?: number;
  "followers_detail"?: unknown;
  "following_count"?: number;
  "friends_status"?: number;
  "geofencing"?: unknown;
  "google_account"?: string;
  "has_email"?: boolean;
  "has_facebook_token"?: boolean;
  "has_insights"?: boolean;
  "has_orders"?: boolean;
  "has_twitter_token"?: boolean;
  "has_youtube_token"?: boolean;
  "hide_search"?: boolean;
  "homepage_bottom_toast"?: unknown;
  "ins_id"?: string;
  "is_ad_fake"?: boolean;
  "is_block"?: boolean;
  "is_discipline_member"?: boolean;
  "is_mute"?: number;
  "is_mute_lives"?: number;
  "is_mute_non_story_post"?: number;
  "is_mute_story"?: number;
  "is_phone_binded"?: boolean;
  "is_star"?: boolean;
  "item_list"?: unknown;
  "language"?: string;
  "live_agreement"?: number;
  "live_commerce"?: boolean;
  "live_verify"?: number;
  "mention_status"?: number;
  "mutual_relation_avatars"?: unknown;
  "need_points"?: unknown;
  "need_recommend"?: number;
  "nickname"?: string;
  "platform_sync_info"?: unknown;
  "prevent_download"?: boolean;
  "react_setting"?: number;
  "region"?: string;
  "relative_users"?: unknown;
  "reply_with_video_flag"?: number;
  "room_id"?: number;
  "search_highlight"?: unknown;
  "sec_uid"?: string;
  "secret"?: number;
  "share_info"?: {
  "now_invitation_card_image_urls"?: unknown;
  "share_desc"?: string;
  "share_desc_info"?: string;
  "share_qrcode_url"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<unknown>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "share_title"?: string;
  "share_title_myself"?: string;
  "share_title_other"?: string;
  "share_url"?: string;
  [key: string]: unknown;
};
  "share_qrcode_uri"?: string;
  "shield_comment_notice"?: number;
  "shield_digg_notice"?: number;
  "shield_edit_field_info"?: unknown;
  "shield_follow_notice"?: number;
  "short_id"?: string;
  "show_image_bubble"?: boolean;
  "signature"?: string;
  "special_account"?: {
  "special_account_list"?: unknown;
  [key: string]: unknown;
};
  "special_lock"?: number;
  "status"?: number;
  "stitch_setting"?: number;
  "story_status"?: number;
  "total_favorited"?: number;
  "tw_expire_time"?: number;
  "twitter_id"?: string;
  "twitter_name"?: string;
  "type_label"?: unknown;
  "uid"?: string;
  "unique_id"?: string;
  "unique_id_modify_time"?: number;
  "user_canceled"?: boolean;
  "user_mode"?: number;
  "user_now_pack_info"?: {
  [key: string]: unknown;
};
  "user_period"?: number;
  "user_profile_guide"?: unknown;
  "user_rate"?: number;
  "user_spark_info"?: {
  [key: string]: unknown;
};
  "user_tags"?: unknown;
  "verification_type"?: number;
  "verify_info"?: string;
  "video_icon"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<unknown>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "white_cover_url"?: unknown;
  "with_commerce_entry"?: boolean;
  "with_shop_entry"?: boolean;
  "youtube_channel_id"?: string;
  "youtube_channel_title"?: string;
  "youtube_expire_time"?: number;
  [key: string]: unknown;
};
  "author_user_id"?: number;
  "aweme_acl"?: {
  "download_general"?: {
  "code"?: number;
  "mute"?: boolean;
  "show_type"?: number;
  "transcode"?: number;
  [key: string]: unknown;
};
  "download_mask_panel"?: {
  "code"?: number;
  "mute"?: boolean;
  "show_type"?: number;
  "transcode"?: number;
  [key: string]: unknown;
};
  "platform_list"?: unknown;
  "press_action_list"?: unknown;
  "share_action_list"?: unknown;
  "share_general"?: {
  "code"?: number;
  "mute"?: boolean;
  "show_type"?: number;
  "transcode"?: number;
  [key: string]: unknown;
};
  "share_list_status"?: number;
  [key: string]: unknown;
};
  "aweme_id"?: string;
  "aweme_type"?: number;
  "banners"?: Array<{
  "key"?: {
  "component_key"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
}>;
  "behind_the_song_music_ids"?: unknown;
  "behind_the_song_video_music_ids"?: unknown;
  "bodydance_score"?: number;
  "branded_content_accounts"?: unknown;
  "c2pa_info"?: {
  "aigc_src"?: string;
  "dedup_err"?: string;
  "dedup_src"?: string;
  "first_aigc_src"?: string;
  "first_src"?: string;
  "is_capcut"?: boolean;
  "is_tiktok"?: boolean;
  "last_aigc_src"?: string;
  "last_src"?: string;
  "total_audio"?: number;
  "total_err"?: number;
  "total_img"?: number;
  "total_src"?: number;
  "total_vid"?: number;
  "upload_dur"?: number;
  [key: string]: unknown;
};
  "cc_template_info"?: {
  "author_name"?: string;
  "clip_count"?: number;
  "desc"?: string;
  "duration_milliseconds"?: number;
  "related_music_id"?: string;
  "template_id"?: string;
  [key: string]: unknown;
};
  "cha_list"?: unknown;
  "challenge_position"?: unknown;
  "cmt_swt"?: boolean;
  "collect_stat"?: number;
  "comment_config"?: {
  "comment_panel_show_tab_config"?: unknown;
  "emoji_recommend_list"?: unknown;
  "long_press_recommend_list"?: unknown;
  "preload"?: {
  "preds"?: string;
  [key: string]: unknown;
};
  "quick_comment"?: {
  "enabled"?: boolean;
  [key: string]: unknown;
};
  "quick_comment_emoji_recommend_list"?: unknown;
  [key: string]: unknown;
};
  "comment_topbar_info"?: unknown;
  "commerce_config_data"?: unknown;
  "commerce_info"?: {
  "adv_promotable"?: boolean;
  "auction_ad_invited"?: boolean;
  "branded_content_type"?: number;
  "with_comment_filter_words"?: boolean;
  [key: string]: unknown;
};
  "content_desc"?: string;
  "content_desc_extra"?: Array<unknown>;
  "content_model"?: {
  "custom_biz"?: {
  "aweme_trace"?: string;
  [key: string]: unknown;
};
  "standard_biz"?: {
  "creator_analytics"?: {
  "creator_analytics_entrance_status"?: number;
  [key: string]: unknown;
};
  "e_commerce"?: {
  "ttec_content_tag"?: {
  "recommendation_tag_consumer_str"?: string;
  "recommendation_tag_creator_str"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "tts_voice_info"?: {
  "tts_voice_attr"?: string;
  "tts_voice_reuse_params"?: string;
  [key: string]: unknown;
};
  "vc_filter_info"?: {
  "vc_filter_attr"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "content_original_type"?: number;
  "content_size_type"?: number;
  "content_type"?: string;
  "cover_labels"?: unknown;
  "create_time"?: number;
  "creation_info"?: {
  "creation_used_functions"?: Array<string>;
  [key: string]: unknown;
};
  "desc"?: string;
  "desc_language"?: string;
  "disable_search_trending_bar"?: boolean;
  "distance"?: string;
  "distribute_type"?: number;
  "follow_up_publish_from_id"?: number;
  "geofencing"?: unknown;
  "geofencing_regions"?: unknown;
  "green_screen_materials"?: unknown;
  "group_id"?: string;
  "group_id_list"?: {
  "GroupdIdList0"?: Array<number>;
  "GroupdIdList1"?: Array<number>;
  [key: string]: unknown;
};
  "has_danmaku"?: boolean;
  "has_promote_entry"?: number;
  "has_vs_entry"?: boolean;
  "have_dashboard"?: boolean;
  "hybrid_label"?: unknown;
  "image_infos"?: unknown;
  "interact_permission"?: {
  "allow_adding_as_post"?: {
  "status"?: number;
  [key: string]: unknown;
};
  "allow_adding_to_story"?: number;
  "allow_create_sticker"?: {
  "status"?: number;
  [key: string]: unknown;
};
  "allow_story_switch_to_post"?: {
  [key: string]: unknown;
};
  "duet"?: number;
  "duet_privacy_setting"?: number;
  "stitch"?: number;
  "stitch_privacy_setting"?: number;
  "upvote"?: number;
  [key: string]: unknown;
};
  "interaction_stickers"?: unknown;
  "is_ads"?: boolean;
  "is_description_translatable"?: boolean;
  "is_hash_tag"?: number;
  "is_nff_or_nr"?: boolean;
  "is_on_this_day"?: number;
  "is_pgcshow"?: boolean;
  "is_preview"?: number;
  "is_relieve"?: boolean;
  "is_text_sticker_translatable"?: boolean;
  "is_title_translatable"?: boolean;
  "is_top"?: number;
  "is_vr"?: boolean;
  "item_comment_settings"?: number;
  "item_duet"?: number;
  "item_react"?: number;
  "item_stitch"?: number;
  "label_top"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "label_top_text"?: unknown;
  "long_video"?: unknown;
  "main_arch_common"?: string;
  "mask_infos"?: Array<unknown>;
  "misc_info"?: string;
  "muf_comment_info_v2"?: unknown;
  "music"?: {
  "album"?: string;
  "allow_offline_music_to_detail_page"?: boolean;
  "artists"?: Array<unknown>;
  "audition_duration"?: number;
  "author"?: string;
  "author_deleted"?: boolean;
  "author_position"?: unknown;
  "avatar_medium"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "avatar_thumb"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "binded_challenge_id"?: number;
  "can_be_stitched"?: boolean;
  "can_not_reuse"?: boolean;
  "collect_stat"?: number;
  "commercial_right_type"?: number;
  "cover_large"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "cover_medium"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "cover_thumb"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "create_time"?: number;
  "dmv_auto_show"?: boolean;
  "duration"?: number;
  "duration_high_precision"?: {
  "audition_duration_precision"?: number;
  "duration_precision"?: number;
  "shoot_duration_precision"?: number;
  "video_duration_precision"?: number;
  [key: string]: unknown;
};
  "external_song_info"?: Array<unknown>;
  "extra"?: string;
  "has_commerce_right"?: boolean;
  "id"?: number;
  "id_str"?: string;
  "is_audio_url_with_cookie"?: boolean;
  "is_author_artist"?: boolean;
  "is_commerce_music"?: boolean;
  "is_matched_metadata"?: boolean;
  "is_original"?: boolean;
  "is_original_sound"?: boolean;
  "is_pgc"?: boolean;
  "is_play_music"?: boolean;
  "is_shooting_allow"?: boolean;
  "log_extra"?: string;
  "lyric_short_position"?: unknown;
  "meme_song_info"?: {
  [key: string]: unknown;
};
  "mid"?: string;
  "multi_bit_rate_play_info"?: unknown;
  "mute_share"?: boolean;
  "offline_desc"?: string;
  "owner_handle"?: string;
  "owner_id"?: string;
  "owner_nickname"?: string;
  "play_url"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "position"?: unknown;
  "prevent_download"?: boolean;
  "preview_end_time"?: number;
  "preview_start_time"?: number;
  "recommend_status"?: number;
  "search_highlight"?: unknown;
  "sec_uid"?: string;
  "shoot_duration"?: number;
  "source_platform"?: number;
  "status"?: number;
  "tag_list"?: unknown;
  "title"?: string;
  "tt_to_dsp_song_infos"?: Array<unknown>;
  "uncert_artists"?: unknown;
  "user_count"?: number;
  "video_duration"?: number;
  [key: string]: unknown;
};
  "music_begin_time_in_ms"?: number;
  "music_end_time_in_ms"?: number;
  "music_selected_from"?: string;
  "music_title_style"?: number;
  "music_volume"?: string;
  "need_trim_step"?: boolean;
  "need_vs_entry"?: boolean;
  "nickname_position"?: unknown;
  "no_selected_music"?: boolean;
  "operator_boost_info"?: unknown;
  "origin_comment_ids"?: unknown;
  "origin_volume"?: string;
  "original_client_text"?: {
  "markup_text"?: string;
  "text_extra"?: Array<{
  "sec_uid"?: string;
  "tag_id"?: string;
  "type"?: number;
  "user_id"?: string;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  "picked_users"?: Array<unknown>;
  "playlist_blocked"?: boolean;
  "playlist_info"?: {
  "index"?: number;
  "item_total"?: number;
  "mix_id"?: string;
  "name"?: string;
  [key: string]: unknown;
};
  "poi_re_tag_signal"?: number;
  "position"?: unknown;
  "prevent_download"?: boolean;
  "products_info"?: unknown;
  "promote_capcut_toggle"?: number;
  "promote_icon_text"?: string;
  "promote_toast"?: string;
  "promote_toast_key"?: string;
  "question_list"?: unknown;
  "quick_reply_emojis"?: Array<string>;
  "rate"?: number;
  "reference_tts_voice_ids"?: unknown;
  "reference_voice_filter_ids"?: unknown;
  "region"?: string;
  "risk_infos"?: {
  "content"?: string;
  "risk_sink"?: boolean;
  "type"?: number;
  "vote"?: boolean;
  "warn"?: boolean;
  [key: string]: unknown;
};
  "search_highlight"?: unknown;
  "share_info"?: {
  "bool_persist"?: number;
  "now_invitation_card_image_urls"?: unknown;
  "share_desc"?: string;
  "share_desc_info"?: string;
  "share_link_desc"?: string;
  "share_quote"?: string;
  "share_signature_desc"?: string;
  "share_signature_url"?: string;
  "share_title"?: string;
  "share_title_myself"?: string;
  "share_title_other"?: string;
  "share_url"?: string;
  "whatsapp_desc"?: string;
  [key: string]: unknown;
};
  "share_url"?: string;
  "shoot_tab_name"?: string;
  "social_interaction_blob"?: {
  "auxiliary_model_content"?: string;
  [key: string]: unknown;
};
  "solaria_profile"?: {
  "profile"?: string;
  [key: string]: unknown;
};
  "sort_label"?: string;
  "standard_component_info"?: {
  "banner_enabled"?: boolean;
  [key: string]: unknown;
};
  "statistics"?: {
  "aweme_id"?: string;
  "collect_count"?: number;
  "comment_count"?: number;
  "digg_count"?: number;
  "download_count"?: number;
  "forward_count"?: number;
  "lose_comment_count"?: number;
  "lose_count"?: number;
  "play_count"?: number;
  "repost_count"?: number;
  "share_count"?: number;
  "whatsapp_share_count"?: number;
  [key: string]: unknown;
};
  "status"?: {
  "allow_comment"?: boolean;
  "allow_share"?: boolean;
  "aweme_id"?: string;
  "download_status"?: number;
  "in_reviewing"?: boolean;
  "is_delete"?: boolean;
  "is_prohibited"?: boolean;
  "private_status"?: number;
  "review_result"?: {
  "review_status"?: number;
  [key: string]: unknown;
};
  "reviewed"?: number;
  "self_see"?: boolean;
  [key: string]: unknown;
};
  "suggest_words"?: {
  "suggest_words"?: Array<{
  "hint_text"?: string;
  "qrec_virtual_enable"?: string;
  "scene"?: string;
  "words"?: Array<{
  "penetrate_info"?: string;
  "word"?: string;
  "word_id"?: string;
  "word_record"?: {
  "words_lang"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
}>;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  "support_danmaku"?: boolean;
  "text_extra"?: Array<{
  "end"?: number;
  "sec_uid"?: string;
  "start"?: number;
  "type"?: number;
  "user_id"?: string;
  [key: string]: unknown;
}>;
  "text_sticker_major_lang"?: string;
  "title_language"?: string;
  "ttec_suggest_words"?: {
  "ttec_suggest_words"?: unknown;
  [key: string]: unknown;
};
  "tts_voice_ids"?: unknown;
  "ttt_product_recall_type"?: number;
  "uniqid_position"?: unknown;
  "upvote_info"?: {
  "friends_recall_info"?: string;
  "repost_initiate_score"?: number;
  "user_upvoted"?: boolean;
  [key: string]: unknown;
};
  "upvote_preload"?: {
  "need_pull_upvote_info"?: boolean;
  [key: string]: unknown;
};
  "used_full_song"?: boolean;
  "user_digged"?: number;
  "video"?: {
  "CoverTsp"?: number;
  "ai_dynamic_cover"?: {
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  [key: string]: unknown;
};
  "ai_dynamic_cover_bak"?: {
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  [key: string]: unknown;
};
  "animated_cover"?: {
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  [key: string]: unknown;
};
  "big_thumbs"?: Array<{
  "duration"?: number;
  "fext"?: string;
  "img_num"?: number;
  "img_uris"?: Array<string>;
  "img_url"?: string;
  "img_urls"?: Array<string>;
  "img_x_len"?: number;
  "img_x_size"?: number;
  "img_y_len"?: number;
  "img_y_size"?: number;
  "interval"?: number;
  "uri"?: string;
  [key: string]: unknown;
}>;
  "bit_rate"?: Array<{
  "HDR_bit"?: string;
  "HDR_type"?: string;
  "bit_rate"?: number;
  "dub_infos"?: unknown;
  "fps"?: number;
  "gear_name"?: string;
  "is_bytevc1"?: number;
  "play_addr"?: {
  "data_size"?: number;
  "file_cs"?: string;
  "file_hash"?: string;
  "height"?: number;
  "uri"?: string;
  "url_key"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "quality_type"?: number;
  "video_extra"?: string;
  [key: string]: unknown;
}>;
  "bit_rate_audio"?: Array<unknown>;
  "cdn_url_expired"?: number;
  "cla_info"?: {
  "caption_infos"?: Array<{
  "caption_format"?: string;
  "caption_length"?: number;
  "cla_subtitle_id"?: number;
  "complaint_id"?: number;
  "expire"?: number;
  "is_auto_generated"?: boolean;
  "is_original_caption"?: boolean;
  "lang"?: string;
  "language_code"?: string;
  "language_id"?: number;
  "source_tag"?: string;
  "sub_id"?: number;
  "sub_version"?: string;
  "subtitle_type"?: number;
  "translation_type"?: number;
  "translator_id"?: number;
  "url"?: string;
  "url_list"?: Array<string>;
  "variant"?: string;
  [key: string]: unknown;
}>;
  "captions_type"?: number;
  "creator_edited_caption_id"?: number;
  "enable_auto_caption"?: number;
  "has_original_audio"?: number;
  "hide_original_caption"?: boolean;
  "no_caption_reason"?: number;
  "original_language_info"?: {
  "can_translate_realtime"?: boolean;
  "can_translate_realtime_skip_translation_lang_check"?: boolean;
  "first_subtitle_time"?: number;
  "is_burnin_caption"?: boolean;
  "lang"?: string;
  "language_code"?: string;
  "language_id"?: number;
  "original_caption_type"?: number;
  [key: string]: unknown;
};
  "vertical_positions"?: unknown;
  [key: string]: unknown;
};
  "cover"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "cover_is_custom"?: boolean;
  "download_addr"?: {
  "data_size"?: number;
  "file_cs"?: string;
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "download_no_watermark_addr"?: {
  "data_size"?: number;
  "file_cs"?: string;
  "file_hash"?: string;
  "height"?: number;
  "uri"?: string;
  "url_key"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "duration"?: number;
  "dynamic_cover"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "has_watermark"?: boolean;
  "height"?: number;
  "is_bytevc1"?: number;
  "is_callback"?: boolean;
  "is_long_video"?: number;
  "meta"?: string;
  "misc_download_addrs"?: string;
  "need_set_token"?: boolean;
  "origin_cover"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "play_addr"?: {
  "data_size"?: number;
  "file_cs"?: string;
  "file_hash"?: string;
  "height"?: number;
  "uri"?: string;
  "url_key"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "play_addr_bytevc1"?: {
  "data_size"?: number;
  "file_cs"?: string;
  "file_hash"?: string;
  "height"?: number;
  "uri"?: string;
  "url_key"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "play_addr_h264"?: {
  "data_size"?: number;
  "file_cs"?: string;
  "file_hash"?: string;
  "height"?: number;
  "uri"?: string;
  "url_key"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "ratio"?: string;
  "source_HDR_type"?: number;
  "tags"?: unknown;
  "video_model"?: string;
  "width"?: number;
  [key: string]: unknown;
};
  "video_control"?: {
  "allow_download"?: boolean;
  "allow_duet"?: boolean;
  "allow_dynamic_wallpaper"?: boolean;
  "allow_music"?: boolean;
  "allow_react"?: boolean;
  "allow_stitch"?: boolean;
  "draft_progress_bar"?: number;
  "prevent_download_type"?: number;
  "share_type"?: number;
  "show_progress_bar"?: number;
  "timer_status"?: number;
  [key: string]: unknown;
};
  "video_labels"?: Array<unknown>;
  "video_text"?: Array<unknown>;
  "visual_search_info"?: {
  [key: string]: unknown;
};
  "voice_filter_ids"?: unknown;
  "with_promotional_music"?: boolean;
  "without_watermark"?: boolean;
  "is_eligible_for_commission"?: boolean;
  "is_paid_partnership"?: boolean;
  "create_time_utc"?: string;
  "url"?: string;
  "shop_product_url"?: string;
  [key: string]: unknown;
};
  "extra"?: {
  "fatal_item_ids"?: Array<unknown>;
  "logid"?: string;
  "now"?: number;
  [key: string]: unknown;
};
  "log_pb"?: {
  "impr_id"?: string;
  [key: string]: unknown;
};
  "status_code"?: number;
  "status_msg"?: string;
  "transcript"?: string;
  [key: string]: unknown;
}) | ({
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "aweme_detail"?: {
  "aweme_id"?: string;
  "desc"?: string;
  "desc_language"?: string;
  "region"?: string;
  "statistics"?: {
  "aweme_id"?: string;
  "collect_count"?: number;
  "comment_count"?: number;
  "digg_count"?: number;
  "download_count"?: number;
  "forward_count"?: number;
  "lose_comment_count"?: number;
  "lose_count"?: number;
  "play_count"?: number;
  "repost_count"?: number;
  "share_count"?: number;
  "whatsapp_share_count"?: number;
  [key: string]: unknown;
};
  "video"?: {
  "CoverTsp"?: number;
  "ai_dynamic_cover"?: {
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  [key: string]: unknown;
};
  "ai_dynamic_cover_bak"?: {
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  [key: string]: unknown;
};
  "animated_cover"?: {
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  [key: string]: unknown;
};
  "bit_rate"?: Array<{
  "HDR_bit"?: string;
  "HDR_type"?: string;
  "bit_rate"?: number;
  "dub_infos"?: unknown;
  "fid_profile_labels"?: string;
  "fps"?: number;
  "gear_name"?: string;
  "is_bytevc1"?: number;
  "play_addr"?: {
  "data_size"?: number;
  "file_cs"?: string;
  "file_hash"?: string;
  "height"?: number;
  "uri"?: string;
  "url_key"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "quality_type"?: number;
  "video_extra"?: string;
  [key: string]: unknown;
}>;
  "bit_rate_audio"?: Array<unknown>;
  "cdn_url_expired"?: number;
  "cover"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "cover_is_custom"?: boolean;
  "did_profile_labels"?: string;
  "download_addr"?: {
  "data_size"?: number;
  "file_cs"?: string;
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "download_no_watermark_addr"?: {
  "data_size"?: number;
  "file_cs"?: string;
  "file_hash"?: string;
  "height"?: number;
  "uri"?: string;
  "url_key"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "duration"?: number;
  "dynamic_cover"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "has_watermark"?: boolean;
  "height"?: number;
  "is_bytevc1"?: number;
  "is_callback"?: boolean;
  "is_long_video"?: number;
  "meta"?: string;
  "misc_download_addrs"?: string;
  "need_set_token"?: boolean;
  "origin_cover"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "play_addr"?: {
  "data_size"?: number;
  "file_cs"?: string;
  "file_hash"?: string;
  "height"?: number;
  "uri"?: string;
  "url_key"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "play_addr_bytevc1"?: {
  "data_size"?: number;
  "file_cs"?: string;
  "file_hash"?: string;
  "height"?: number;
  "uri"?: string;
  "url_key"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "play_addr_h264"?: {
  "data_size"?: number;
  "file_cs"?: string;
  "file_hash"?: string;
  "height"?: number;
  "uri"?: string;
  "url_key"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "ratio"?: string;
  "source_HDR_type"?: number;
  "tags"?: unknown;
  "vid_profile_labels"?: string;
  "video_model"?: string;
  "width"?: number;
  [key: string]: unknown;
};
  "author"?: {
  "accept_private_policy"?: boolean;
  "account_labels"?: unknown;
  "account_region"?: string;
  "ad_cover_url"?: unknown;
  "advance_feature_item_order"?: unknown;
  "advanced_feature_info"?: unknown;
  "apple_account"?: number;
  "authority_status"?: number;
  "avatar_168x168"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "avatar_larger"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "avatar_thumb"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "avatar_uri"?: string;
  "aweme_count"?: number;
  "bind_phone"?: string;
  "bold_fields"?: unknown;
  "can_message_follow_status_list"?: Array<number>;
  "can_set_geofencing"?: unknown;
  "cha_list"?: unknown;
  "comment_filter_status"?: number;
  "comment_setting"?: number;
  "commerce_user_level"?: number;
  "cover_url"?: Array<unknown>;
  "create_time"?: number;
  "custom_verify"?: string;
  "cv_level"?: string;
  "download_prompt_ts"?: number;
  "download_setting"?: number;
  "duet_setting"?: number;
  "enabled_filter_all_comments"?: boolean;
  "enterprise_verify_reason"?: string;
  "events"?: unknown;
  "fake_data_info"?: {
  [key: string]: unknown;
};
  "favoriting_count"?: number;
  "fb_expire_time"?: number;
  "follow_status"?: number;
  "follower_count"?: number;
  "follower_status"?: number;
  "followers_detail"?: unknown;
  "following_count"?: number;
  "friends_status"?: number;
  "geofencing"?: unknown;
  "google_account"?: string;
  "has_email"?: boolean;
  "has_facebook_token"?: boolean;
  "has_insights"?: boolean;
  "has_orders"?: boolean;
  "has_twitter_token"?: boolean;
  "has_youtube_token"?: boolean;
  "hide_search"?: boolean;
  "homepage_bottom_toast"?: unknown;
  "ins_id"?: string;
  "is_ad_fake"?: boolean;
  "is_block"?: boolean;
  "is_discipline_member"?: boolean;
  "is_mute"?: number;
  "is_mute_lives"?: number;
  "is_mute_non_story_post"?: number;
  "is_mute_story"?: number;
  "is_phone_binded"?: boolean;
  "is_star"?: boolean;
  "item_list"?: unknown;
  "language"?: string;
  "live_agreement"?: number;
  "live_commerce"?: boolean;
  "live_verify"?: number;
  "mention_status"?: number;
  "mutual_relation_avatars"?: unknown;
  "need_points"?: unknown;
  "need_recommend"?: number;
  "nickname"?: string;
  "platform_sync_info"?: unknown;
  "prevent_download"?: boolean;
  "react_setting"?: number;
  "region"?: string;
  "relative_users"?: unknown;
  "reply_with_video_flag"?: number;
  "room_id"?: number;
  "search_highlight"?: unknown;
  "sec_uid"?: string;
  "secret"?: number;
  "share_info"?: {
  "now_invitation_card_image_urls"?: unknown;
  "share_desc"?: string;
  "share_desc_info"?: string;
  "share_qrcode_url"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<unknown>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "share_title"?: string;
  "share_title_myself"?: string;
  "share_title_other"?: string;
  "share_url"?: string;
  [key: string]: unknown;
};
  "share_qrcode_uri"?: string;
  "shield_comment_notice"?: number;
  "shield_digg_notice"?: number;
  "shield_edit_field_info"?: unknown;
  "shield_follow_notice"?: number;
  "short_id"?: string;
  "show_image_bubble"?: boolean;
  "signature"?: string;
  "special_account"?: {
  "special_account_list"?: unknown;
  [key: string]: unknown;
};
  "special_lock"?: number;
  "status"?: number;
  "stitch_setting"?: number;
  "story_status"?: number;
  "total_favorited"?: number;
  "tw_expire_time"?: number;
  "twitter_id"?: string;
  "twitter_name"?: string;
  "type_label"?: unknown;
  "uid"?: string;
  "unique_id"?: string;
  "unique_id_modify_time"?: number;
  "user_canceled"?: boolean;
  "user_mode"?: number;
  "user_now_pack_info"?: {
  [key: string]: unknown;
};
  "user_period"?: number;
  "user_profile_guide"?: unknown;
  "user_rate"?: number;
  "user_spark_info"?: {
  [key: string]: unknown;
};
  "user_tags"?: unknown;
  "verification_type"?: number;
  "verify_info"?: string;
  "video_icon"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<unknown>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "white_cover_url"?: unknown;
  "with_commerce_entry"?: boolean;
  "with_shop_entry"?: boolean;
  "youtube_channel_id"?: string;
  "youtube_channel_title"?: string;
  "youtube_expire_time"?: number;
  [key: string]: unknown;
};
  "create_time"?: number;
  "is_ad"?: boolean;
  "is_eligible_for_commission"?: boolean;
  "is_paid_partnership"?: boolean;
  "create_time_utc"?: string;
  "url"?: string;
  "shop_product_url"?: string;
  [key: string]: unknown;
};
  "transcript"?: string;
  [key: string]: unknown;
});

export type GetV1TiktokVideoTranscriptParams = {
  "url": string;
  "language"?: string;
  "use_ai_as_fallback"?: string;
};

export type GetV1TiktokVideoTranscriptResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "id"?: string;
  "url"?: string;
  "transcript"?: string;
  [key: string]: unknown;
};

export type GetV1TiktokUserLiveParams = {
  "handle": string;
};

export type GetV1TiktokUserLiveResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "is_live"?: boolean;
  "liveRoomUserInfo"?: {
  "avatarLarger"?: string;
  "avatarMedium"?: string;
  "avatarThumb"?: string;
  "id"?: string;
  "nickname"?: string;
  "secUid"?: string;
  "secret"?: boolean;
  "uniqueId"?: string;
  "verified"?: boolean;
  "roomId"?: string;
  "signature"?: string;
  "status"?: number;
  "followStatus"?: number;
  "followingCount"?: number;
  "followerCount"?: number;
  [key: string]: unknown;
};
  "liveRoom"?: {
  "coverUrl"?: string;
  "squareCoverImg"?: string;
  "title"?: string;
  "startTime"?: number;
  "status"?: number;
  "paidEvent"?: {
  "event_id"?: number;
  "paid_type"?: number;
  [key: string]: unknown;
};
  "liveSubOnly"?: number;
  "liveRoomMode"?: number;
  "hashTagId"?: number;
  "gameTagId"?: number;
  "liveRoomStats"?: {
  "enterCount"?: number;
  "userCount"?: number;
  [key: string]: unknown;
};
  "streamData"?: {
  "pull_data"?: {
  "options"?: {
  "default_quality"?: {
  "icon_type"?: number;
  "level"?: number;
  "name"?: string;
  "resolution"?: string;
  "sdk_key"?: string;
  "v_codec"?: string;
  [key: string]: unknown;
};
  "qualities"?: Array<{
  "icon_type"?: number;
  "level"?: number;
  "name"?: string;
  "resolution"?: string;
  "sdk_key"?: string;
  "v_codec"?: string;
  [key: string]: unknown;
}>;
  "show_quality_button"?: boolean;
  [key: string]: unknown;
};
  "stream_data"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "streamId"?: string;
  "multiStreamScene"?: number;
  "multiStreamSource"?: number;
  "hevcStreamData"?: {
  "pull_data"?: {
  "options"?: {
  "default_quality"?: {
  "icon_type"?: number;
  "level"?: number;
  "name"?: string;
  "resolution"?: string;
  "sdk_key"?: string;
  "v_codec"?: string;
  [key: string]: unknown;
};
  "qualities"?: Array<{
  "icon_type"?: number;
  "level"?: number;
  "name"?: string;
  "resolution"?: string;
  "sdk_key"?: string;
  "v_codec"?: string;
  [key: string]: unknown;
}>;
  "show_quality_button"?: boolean;
  [key: string]: unknown;
};
  "stream_data"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  [key: string]: unknown;
};

export type GetV1TiktokLiveParams = {
  "room_id": string;
  "user_id": string;
};

export type GetV1TiktokLiveResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "room_id"?: string;
  "like_count"?: number;
  "viewer_count"?: number;
  "status"?: string;
  "title"?: string;
  "cover_url"?: string;
  "owner"?: {
  "id"?: string;
  "username"?: string;
  "display_name"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
};

export type GetV1TiktokVideoCommentsParams = {
  "url": string;
  "cursor"?: number;
  "trim"?: boolean;
};

export type GetV1TiktokVideoCommentsResponse = ({
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "alias_comment_deleted"?: boolean;
  "comments"?: Array<{
  "author_pin"?: boolean;
  "aweme_id"?: string;
  "cid"?: string;
  "collect_stat"?: number;
  "comment_language"?: string;
  "comment_post_item_ids"?: unknown;
  "create_time"?: number;
  "digg_count"?: number;
  "image_list"?: unknown;
  "is_author_digged"?: boolean;
  "is_comment_translatable"?: boolean;
  "label_list"?: unknown;
  "no_show"?: boolean;
  "reply_comment"?: unknown;
  "reply_comment_total"?: number;
  "reply_id"?: string;
  "reply_to_reply_id"?: string;
  "share_info"?: {
  "acl"?: {
  "code"?: number;
  "extra"?: string;
  [key: string]: unknown;
};
  "desc"?: string;
  "title"?: string;
  "url"?: string;
  [key: string]: unknown;
};
  "sort_extra_score"?: {
  "reply_score"?: number;
  "show_more_score"?: number;
  [key: string]: unknown;
};
  "sort_tags"?: string;
  "status"?: number;
  "stick_position"?: number;
  "text"?: string;
  "text_extra"?: Array<unknown>;
  "trans_btn_style"?: number;
  "user"?: {
  "account_labels"?: unknown;
  "ad_cover_url"?: unknown;
  "advance_feature_item_order"?: unknown;
  "advanced_feature_info"?: unknown;
  "avatar_thumb"?: {
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  [key: string]: unknown;
};
  "bold_fields"?: unknown;
  "can_message_follow_status_list"?: unknown;
  "can_set_geofencing"?: unknown;
  "cha_list"?: unknown;
  "cover_url"?: unknown;
  "custom_verify"?: string;
  "enterprise_verify_reason"?: string;
  "events"?: unknown;
  "followers_detail"?: unknown;
  "geofencing"?: unknown;
  "homepage_bottom_toast"?: unknown;
  "item_list"?: unknown;
  "mutual_relation_avatars"?: unknown;
  "need_points"?: unknown;
  "nickname"?: string;
  "platform_sync_info"?: unknown;
  "predicted_age_group"?: string;
  "relative_users"?: unknown;
  "search_highlight"?: unknown;
  "sec_uid"?: string;
  "shield_edit_field_info"?: unknown;
  "type_label"?: unknown;
  "uid"?: string;
  "unique_id"?: string;
  "user_profile_guide"?: unknown;
  "user_tags"?: unknown;
  "white_cover_url"?: unknown;
  [key: string]: unknown;
};
  "user_buried"?: boolean;
  "user_digged"?: number;
  [key: string]: unknown;
}>;
  "cursor"?: number;
  "extra"?: {
  "api_debug_info"?: unknown;
  "fatal_item_ids"?: unknown;
  "now"?: number;
  [key: string]: unknown;
};
  "has_filtered_comments"?: number;
  "has_more"?: number;
  "log_pb"?: {
  "impr_id"?: string;
  [key: string]: unknown;
};
  "reply_style"?: number;
  "status_code"?: number;
  "status_msg"?: string;
  "top_gifts"?: unknown;
  "total"?: number;
  [key: string]: unknown;
}) | ({
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "comments"?: Array<{
  "aweme_id"?: string;
  "text"?: string;
  "user"?: {
  "account_labels"?: unknown;
  "ad_cover_url"?: unknown;
  "advance_feature_item_order"?: unknown;
  "advanced_feature_info"?: unknown;
  "avatar_thumb"?: {
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  [key: string]: unknown;
};
  "bold_fields"?: unknown;
  "can_message_follow_status_list"?: unknown;
  "can_set_geofencing"?: unknown;
  "cha_list"?: unknown;
  "cover_url"?: unknown;
  "custom_verify"?: string;
  "enterprise_verify_reason"?: string;
  "events"?: unknown;
  "followers_detail"?: unknown;
  "geofencing"?: unknown;
  "homepage_bottom_toast"?: unknown;
  "item_list"?: unknown;
  "mutual_relation_avatars"?: unknown;
  "need_points"?: unknown;
  "nickname"?: string;
  "platform_sync_info"?: unknown;
  "relative_users"?: unknown;
  "search_highlight"?: unknown;
  "sec_uid"?: string;
  "shield_edit_field_info"?: unknown;
  "type_label"?: unknown;
  "uid"?: string;
  "unique_id"?: string;
  "user_profile_guide"?: unknown;
  "user_tags"?: unknown;
  "white_cover_url"?: unknown;
  [key: string]: unknown;
};
  "create_time"?: number;
  "reply_comment_total"?: number;
  "digg_count"?: number;
  "comment_language"?: string;
  [key: string]: unknown;
}>;
  "cursor"?: number;
  "total"?: number;
  [key: string]: unknown;
});

export type GetV1TiktokVideoCommentRepliesParams = {
  "comment_id": string;
  "url": string;
  "cursor"?: number;
};

export type GetV1TiktokVideoCommentRepliesResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "comments"?: Array<{
  "aweme_id"?: string;
  "cid"?: string;
  "collect_stat"?: number;
  "comment_language"?: string;
  "comment_post_item_ids"?: unknown;
  "create_time"?: number;
  "digg_count"?: number;
  "fold_status"?: number;
  "image_list"?: unknown;
  "is_author_digged"?: boolean;
  "is_comment_translatable"?: boolean;
  "is_high_purchase_intent"?: boolean;
  "label_list"?: unknown;
  "no_show"?: boolean;
  "reply_comment"?: unknown;
  "reply_id"?: string;
  "reply_to_reply_id"?: string;
  "share_info"?: {
  "acl"?: {
  "code"?: number;
  "extra"?: string;
  [key: string]: unknown;
};
  "desc"?: string;
  "title"?: string;
  "url"?: string;
  [key: string]: unknown;
};
  "status"?: number;
  "stick_position"?: number;
  "text"?: string;
  "text_extra"?: Array<unknown>;
  "thread_has_more"?: boolean;
  "thread_id"?: number;
  "trans_btn_style"?: number;
  "user"?: {
  "account_labels"?: unknown;
  "ad_cover_url"?: unknown;
  "advance_feature_item_order"?: unknown;
  "advanced_feature_info"?: unknown;
  "avatar_thumb"?: {
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  [key: string]: unknown;
};
  "bold_fields"?: unknown;
  "can_message_follow_status_list"?: unknown;
  "can_set_geofencing"?: unknown;
  "cha_list"?: unknown;
  "cover_url"?: unknown;
  "custom_verify"?: string;
  "enterprise_verify_reason"?: string;
  "events"?: unknown;
  "followers_detail"?: unknown;
  "geofencing"?: unknown;
  "homepage_bottom_toast"?: unknown;
  "item_list"?: unknown;
  "mutual_relation_avatars"?: unknown;
  "need_points"?: unknown;
  "nickname"?: string;
  "platform_sync_info"?: unknown;
  "predicted_age_group"?: string;
  "relative_users"?: unknown;
  "search_highlight"?: unknown;
  "sec_uid"?: string;
  "shield_edit_field_info"?: unknown;
  "type_label"?: unknown;
  "uid"?: string;
  "unique_id"?: string;
  "user_profile_guide"?: unknown;
  "user_tags"?: unknown;
  "white_cover_url"?: unknown;
  [key: string]: unknown;
};
  "user_buried"?: boolean;
  "user_digged"?: number;
  [key: string]: unknown;
}>;
  "cursor"?: number;
  "extra"?: {
  "fatal_item_ids"?: Array<unknown>;
  "logid"?: string;
  "now"?: number;
  [key: string]: unknown;
};
  "has_more"?: number;
  "log_pb"?: {
  "impr_id"?: string;
  [key: string]: unknown;
};
  "status_code"?: number;
  "status_msg"?: string;
  "total"?: number;
  [key: string]: unknown;
};

export type GetV1TiktokUserFollowingParams = {
  "handle": string;
  "min_time"?: number;
  "trim"?: boolean;
};

export type GetV1TiktokUserFollowingResponse = ({
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "extra"?: {
  "fatal_item_ids"?: Array<unknown>;
  "logid"?: string;
  "now"?: number;
  [key: string]: unknown;
};
  "followings"?: Array<({
  "accept_private_policy"?: boolean;
  "account_labels"?: unknown;
  "account_region"?: string;
  "ad_cover_url"?: unknown;
  "advance_feature_item_order"?: unknown;
  "advanced_feature_info"?: unknown;
  "apple_account"?: number;
  "authority_status"?: number;
  "avatar_168x168"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "avatar_300x300"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "avatar_larger"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "avatar_medium"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "avatar_thumb"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "avatar_uri"?: string;
  "aweme_count"?: number;
  "bind_phone"?: string;
  "bold_fields"?: unknown;
  "can_message_follow_status_list"?: Array<number>;
  "can_set_geofencing"?: unknown;
  "cha_list"?: unknown;
  "comment_filter_status"?: number;
  "comment_setting"?: number;
  "commerce_user_level"?: number;
  "cover_url"?: Array<unknown>;
  "create_time"?: number;
  "custom_verify"?: string;
  "cv_level"?: string;
  "download_prompt_ts"?: number;
  "download_setting"?: number;
  "duet_setting"?: number;
  "enabled_filter_all_comments"?: boolean;
  "enterprise_verify_reason"?: string;
  "events"?: unknown;
  "fake_data_info"?: {
  [key: string]: unknown;
};
  "favoriting_count"?: number;
  "fb_expire_time"?: number;
  "follow_status"?: number;
  "follower_count"?: number;
  "follower_status"?: number;
  "followers_detail"?: unknown;
  "following_count"?: number;
  "friends_status"?: number;
  "geofencing"?: unknown;
  "google_account"?: string;
  "has_email"?: boolean;
  "has_facebook_token"?: boolean;
  "has_insights"?: boolean;
  "has_orders"?: boolean;
  "has_twitter_token"?: boolean;
  "has_youtube_token"?: boolean;
  "hide_search"?: boolean;
  "homepage_bottom_toast"?: unknown;
  "ins_id"?: string;
  "is_ad_fake"?: boolean;
  "is_block"?: boolean;
  "is_discipline_member"?: boolean;
  "is_mute"?: number;
  "is_mute_lives"?: number;
  "is_mute_non_story_post"?: number;
  "is_mute_story"?: number;
  "is_phone_binded"?: boolean;
  "is_star"?: boolean;
  "item_list"?: unknown;
  "language"?: string;
  "live_agreement"?: number;
  "live_commerce"?: boolean;
  "live_verify"?: number;
  "mention_status"?: number;
  "mutual_relation_avatars"?: unknown;
  "need_points"?: unknown;
  "need_recommend"?: number;
  "nickname"?: string;
  "original_musician"?: {
  "digg_count"?: number;
  "music_count"?: number;
  "music_used_count"?: number;
  "new_release_clip_ids"?: unknown;
  [key: string]: unknown;
};
  "platform_sync_info"?: unknown;
  "prevent_download"?: boolean;
  "react_setting"?: number;
  "region"?: string;
  "relative_users"?: unknown;
  "reply_with_video_flag"?: number;
  "room_id"?: number;
  "search_highlight"?: unknown;
  "sec_uid"?: string;
  "secret"?: number;
  "share_info"?: {
  "now_invitation_card_image_urls"?: unknown;
  "share_desc"?: string;
  "share_desc_info"?: string;
  "share_qrcode_url"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<unknown>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "share_title"?: string;
  "share_title_myself"?: string;
  "share_title_other"?: string;
  "share_url"?: string;
  [key: string]: unknown;
};
  "share_qrcode_uri"?: string;
  "shield_comment_notice"?: number;
  "shield_digg_notice"?: number;
  "shield_edit_field_info"?: unknown;
  "shield_follow_notice"?: number;
  "short_id"?: string;
  "show_image_bubble"?: boolean;
  "signature"?: string;
  "special_account"?: {
  "special_account_list"?: unknown;
  [key: string]: unknown;
};
  "special_lock"?: number;
  "status"?: number;
  "stitch_setting"?: number;
  "story_status"?: number;
  "total_favorited"?: number;
  "tw_expire_time"?: number;
  "twitter_id"?: string;
  "twitter_name"?: string;
  "type_label"?: unknown;
  "uid"?: string;
  "unique_id"?: string;
  "unique_id_modify_time"?: number;
  "user_canceled"?: boolean;
  "user_mode"?: number;
  "user_now_pack_info"?: {
  [key: string]: unknown;
};
  "user_period"?: number;
  "user_profile_guide"?: unknown;
  "user_rate"?: number;
  "user_spark_info"?: {
  [key: string]: unknown;
};
  "user_tags"?: unknown;
  "verification_type"?: number;
  "verify_info"?: string;
  "video_icon"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<unknown>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "white_cover_url"?: unknown;
  "with_commerce_entry"?: boolean;
  "with_shop_entry"?: boolean;
  "youtube_channel_id"?: string;
  "youtube_channel_title"?: string;
  "youtube_expire_time"?: number;
  [key: string]: unknown;
}) | ({
  "accept_private_policy"?: boolean;
  "account_labels"?: unknown;
  "account_region"?: string;
  "ad_cover_url"?: unknown;
  "advance_feature_item_order"?: unknown;
  "advanced_feature_info"?: unknown;
  "apple_account"?: number;
  "authority_status"?: number;
  "avatar_168x168"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "avatar_300x300"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "avatar_larger"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "avatar_medium"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "avatar_thumb"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "avatar_uri"?: string;
  "aweme_count"?: number;
  "bind_phone"?: string;
  "bold_fields"?: unknown;
  "can_message_follow_status_list"?: Array<number>;
  "can_set_geofencing"?: unknown;
  "cha_list"?: unknown;
  "comment_filter_status"?: number;
  "comment_setting"?: number;
  "commerce_user_level"?: number;
  "cover_url"?: Array<unknown>;
  "create_time"?: number;
  "custom_verify"?: string;
  "cv_level"?: string;
  "download_prompt_ts"?: number;
  "download_setting"?: number;
  "duet_setting"?: number;
  "enabled_filter_all_comments"?: boolean;
  "enterprise_verify_reason"?: string;
  "events"?: unknown;
  "fake_data_info"?: {
  [key: string]: unknown;
};
  "favoriting_count"?: number;
  "fb_expire_time"?: number;
  "follow_status"?: number;
  "follower_count"?: number;
  "follower_status"?: number;
  "followers_detail"?: unknown;
  "following_count"?: number;
  "friends_status"?: number;
  "geofencing"?: unknown;
  "google_account"?: string;
  "has_email"?: boolean;
  "has_facebook_token"?: boolean;
  "has_insights"?: boolean;
  "has_orders"?: boolean;
  "has_twitter_token"?: boolean;
  "has_youtube_token"?: boolean;
  "hide_search"?: boolean;
  "homepage_bottom_toast"?: unknown;
  "ins_id"?: string;
  "is_ad_fake"?: boolean;
  "is_block"?: boolean;
  "is_discipline_member"?: boolean;
  "is_mute"?: number;
  "is_mute_lives"?: number;
  "is_mute_non_story_post"?: number;
  "is_mute_story"?: number;
  "is_phone_binded"?: boolean;
  "is_star"?: boolean;
  "item_list"?: unknown;
  "language"?: string;
  "live_agreement"?: number;
  "live_commerce"?: boolean;
  "live_verify"?: number;
  "mention_status"?: number;
  "mutual_relation_avatars"?: unknown;
  "need_points"?: unknown;
  "need_recommend"?: number;
  "nickname"?: string;
  "original_musician"?: {
  "digg_count"?: number;
  "music_count"?: number;
  "music_used_count"?: number;
  "new_release_clip_ids"?: unknown;
  [key: string]: unknown;
};
  "platform_sync_info"?: unknown;
  "prevent_download"?: boolean;
  "react_setting"?: number;
  "region"?: string;
  "relative_users"?: unknown;
  "reply_with_video_flag"?: number;
  "room_id"?: number;
  "search_highlight"?: unknown;
  "sec_uid"?: string;
  "secret"?: number;
  "share_info"?: {
  "now_invitation_card_image_urls"?: unknown;
  "share_desc"?: string;
  "share_desc_info"?: string;
  "share_qrcode_url"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<unknown>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "share_title"?: string;
  "share_title_myself"?: string;
  "share_title_other"?: string;
  "share_url"?: string;
  [key: string]: unknown;
};
  "share_qrcode_uri"?: string;
  "shield_comment_notice"?: number;
  "shield_digg_notice"?: number;
  "shield_edit_field_info"?: unknown;
  "shield_follow_notice"?: number;
  "short_id"?: string;
  "show_image_bubble"?: boolean;
  "signature"?: string;
  "special_account"?: {
  "special_account_list"?: unknown;
  [key: string]: unknown;
};
  "special_lock"?: number;
  "status"?: number;
  "stitch_setting"?: number;
  "story_status"?: number;
  "total_favorited"?: number;
  "tw_expire_time"?: number;
  "twitter_id"?: string;
  "twitter_name"?: string;
  "type_label"?: unknown;
  "uid"?: string;
  "unique_id"?: string;
  "unique_id_modify_time"?: number;
  "user_all_story_metadata"?: {
  [key: string]: unknown;
};
  "user_canceled"?: boolean;
  "user_mode"?: number;
  "user_now_pack_info"?: {
  [key: string]: unknown;
};
  "user_period"?: number;
  "user_profile_guide"?: unknown;
  "user_rate"?: number;
  "user_spark_info"?: {
  [key: string]: unknown;
};
  "user_tags"?: unknown;
  "verification_type"?: number;
  "verify_info"?: string;
  "video_icon"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<unknown>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "white_cover_url"?: unknown;
  "with_commerce_entry"?: boolean;
  "with_shop_entry"?: boolean;
  "youtube_channel_id"?: string;
  "youtube_channel_title"?: string;
  "youtube_expire_time"?: number;
  [key: string]: unknown;
}) | ({
  "accept_private_policy"?: boolean;
  "account_labels"?: unknown;
  "account_region"?: string;
  "ad_cover_url"?: unknown;
  "advance_feature_item_order"?: unknown;
  "advanced_feature_info"?: unknown;
  "apple_account"?: number;
  "authority_status"?: number;
  "avatar_168x168"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "avatar_300x300"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "avatar_larger"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "avatar_medium"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "avatar_thumb"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "avatar_uri"?: string;
  "aweme_count"?: number;
  "bind_phone"?: string;
  "bold_fields"?: unknown;
  "can_message_follow_status_list"?: unknown;
  "can_set_geofencing"?: unknown;
  "cha_list"?: unknown;
  "comment_filter_status"?: number;
  "comment_setting"?: number;
  "commerce_user_level"?: number;
  "cover_url"?: Array<unknown>;
  "create_time"?: number;
  "custom_verify"?: string;
  "cv_level"?: string;
  "download_prompt_ts"?: number;
  "download_setting"?: number;
  "duet_setting"?: number;
  "enabled_filter_all_comments"?: boolean;
  "enterprise_verify_reason"?: string;
  "events"?: unknown;
  "fake_data_info"?: {
  [key: string]: unknown;
};
  "favoriting_count"?: number;
  "fb_expire_time"?: number;
  "follow_status"?: number;
  "follower_count"?: number;
  "follower_status"?: number;
  "followers_detail"?: unknown;
  "following_count"?: number;
  "friends_status"?: number;
  "geofencing"?: unknown;
  "google_account"?: string;
  "has_email"?: boolean;
  "has_facebook_token"?: boolean;
  "has_insights"?: boolean;
  "has_orders"?: boolean;
  "has_twitter_token"?: boolean;
  "has_youtube_token"?: boolean;
  "hide_search"?: boolean;
  "homepage_bottom_toast"?: unknown;
  "ins_id"?: string;
  "is_ad_fake"?: boolean;
  "is_block"?: boolean;
  "is_discipline_member"?: boolean;
  "is_mute"?: number;
  "is_mute_lives"?: number;
  "is_mute_non_story_post"?: number;
  "is_mute_story"?: number;
  "is_phone_binded"?: boolean;
  "is_star"?: boolean;
  "item_list"?: unknown;
  "language"?: string;
  "live_agreement"?: number;
  "live_commerce"?: boolean;
  "live_verify"?: number;
  "mention_status"?: number;
  "mutual_relation_avatars"?: unknown;
  "need_points"?: unknown;
  "need_recommend"?: number;
  "nickname"?: string;
  "original_musician"?: {
  "digg_count"?: number;
  "music_count"?: number;
  "music_used_count"?: number;
  "new_release_clip_ids"?: unknown;
  [key: string]: unknown;
};
  "platform_sync_info"?: unknown;
  "prevent_download"?: boolean;
  "react_setting"?: number;
  "region"?: string;
  "relative_users"?: unknown;
  "reply_with_video_flag"?: number;
  "room_id"?: number;
  "search_highlight"?: unknown;
  "sec_uid"?: string;
  "secret"?: number;
  "share_info"?: {
  "now_invitation_card_image_urls"?: unknown;
  "share_desc"?: string;
  "share_desc_info"?: string;
  "share_qrcode_url"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<unknown>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "share_title"?: string;
  "share_title_myself"?: string;
  "share_title_other"?: string;
  "share_url"?: string;
  [key: string]: unknown;
};
  "share_qrcode_uri"?: string;
  "shield_comment_notice"?: number;
  "shield_digg_notice"?: number;
  "shield_edit_field_info"?: unknown;
  "shield_follow_notice"?: number;
  "short_id"?: string;
  "show_image_bubble"?: boolean;
  "signature"?: string;
  "special_account"?: {
  "special_account_list"?: unknown;
  [key: string]: unknown;
};
  "special_lock"?: number;
  "status"?: number;
  "stitch_setting"?: number;
  "story_status"?: number;
  "total_favorited"?: number;
  "tw_expire_time"?: number;
  "twitter_id"?: string;
  "twitter_name"?: string;
  "type_label"?: unknown;
  "uid"?: string;
  "unique_id"?: string;
  "unique_id_modify_time"?: number;
  "user_canceled"?: boolean;
  "user_mode"?: number;
  "user_now_pack_info"?: {
  [key: string]: unknown;
};
  "user_period"?: number;
  "user_profile_guide"?: unknown;
  "user_rate"?: number;
  "user_spark_info"?: {
  [key: string]: unknown;
};
  "user_tags"?: unknown;
  "verification_type"?: number;
  "verify_info"?: string;
  "video_icon"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<unknown>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "white_cover_url"?: unknown;
  "with_commerce_entry"?: boolean;
  "with_shop_entry"?: boolean;
  "youtube_channel_id"?: string;
  "youtube_channel_title"?: string;
  "youtube_expire_time"?: number;
  [key: string]: unknown;
})>;
  "has_more"?: boolean;
  "log_pb"?: {
  "impr_id"?: string;
  [key: string]: unknown;
};
  "max_time"?: number;
  "min_time"?: number;
  "myself_user_id"?: string;
  "next_page_token"?: string;
  "offset"?: number;
  "rec_has_more"?: boolean;
  "status_code"?: number;
  "status_msg"?: string;
  "total"?: number;
  [key: string]: unknown;
}) | ({
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "followings"?: Array<{
  "create_time"?: number;
  "follower_count"?: number;
  "following_count"?: number;
  "language"?: string;
  "nickname"?: string;
  "region"?: string;
  "sec_uid"?: string;
  "signature"?: string;
  "uid"?: string;
  "unique_id"?: string;
  "avatar_medium"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  [key: string]: unknown;
}>;
  "min_time"?: number;
  "total"?: number;
  [key: string]: unknown;
});

export type GetV1TiktokUserFollowersParams = {
  "handle"?: string;
  "user_id"?: string;
  "min_time"?: number;
  "trim"?: boolean;
};

export type GetV1TiktokUserFollowersResponse = ({
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "extra"?: {
  "fatal_item_ids"?: Array<unknown>;
  "logid"?: string;
  "now"?: number;
  [key: string]: unknown;
};
  "followers"?: Array<{
  "accept_private_policy"?: boolean;
  "account_labels"?: unknown;
  "account_region"?: string;
  "ad_cover_url"?: unknown;
  "advance_feature_item_order"?: unknown;
  "advanced_feature_info"?: unknown;
  "apple_account"?: number;
  "authority_status"?: number;
  "avatar_168x168"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "avatar_300x300"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "avatar_larger"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "avatar_medium"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "avatar_thumb"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "avatar_uri"?: string;
  "aweme_count"?: number;
  "bind_phone"?: string;
  "bold_fields"?: unknown;
  "can_message_follow_status_list"?: Array<number>;
  "can_set_geofencing"?: unknown;
  "cha_list"?: unknown;
  "comment_filter_status"?: number;
  "comment_setting"?: number;
  "commerce_user_level"?: number;
  "cover_url"?: Array<unknown>;
  "create_time"?: number;
  "custom_verify"?: string;
  "cv_level"?: string;
  "download_prompt_ts"?: number;
  "download_setting"?: number;
  "duet_setting"?: number;
  "enabled_filter_all_comments"?: boolean;
  "enterprise_verify_reason"?: string;
  "events"?: unknown;
  "fake_data_info"?: {
  [key: string]: unknown;
};
  "favoriting_count"?: number;
  "fb_expire_time"?: number;
  "follow_status"?: number;
  "follower_count"?: number;
  "follower_status"?: number;
  "followers_detail"?: unknown;
  "following_count"?: number;
  "friends_status"?: number;
  "geofencing"?: unknown;
  "google_account"?: string;
  "has_email"?: boolean;
  "has_facebook_token"?: boolean;
  "has_insights"?: boolean;
  "has_orders"?: boolean;
  "has_twitter_token"?: boolean;
  "has_youtube_token"?: boolean;
  "hide_search"?: boolean;
  "homepage_bottom_toast"?: unknown;
  "ins_id"?: string;
  "is_ad_fake"?: boolean;
  "is_block"?: boolean;
  "is_discipline_member"?: boolean;
  "is_mute"?: number;
  "is_mute_lives"?: number;
  "is_mute_non_story_post"?: number;
  "is_mute_story"?: number;
  "is_phone_binded"?: boolean;
  "is_star"?: boolean;
  "item_list"?: unknown;
  "language"?: string;
  "live_agreement"?: number;
  "live_commerce"?: boolean;
  "live_verify"?: number;
  "mention_status"?: number;
  "mutual_relation_avatars"?: unknown;
  "need_points"?: unknown;
  "need_recommend"?: number;
  "nickname"?: string;
  "original_musician"?: {
  "digg_count"?: number;
  "music_count"?: number;
  "music_used_count"?: number;
  "new_release_clip_ids"?: unknown;
  [key: string]: unknown;
};
  "platform_sync_info"?: unknown;
  "prevent_download"?: boolean;
  "react_setting"?: number;
  "region"?: string;
  "relative_users"?: unknown;
  "reply_with_video_flag"?: number;
  "room_id"?: number;
  "search_highlight"?: unknown;
  "sec_uid"?: string;
  "secret"?: number;
  "share_info"?: {
  "now_invitation_card_image_urls"?: unknown;
  "share_desc"?: string;
  "share_desc_info"?: string;
  "share_qrcode_url"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<unknown>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "share_title"?: string;
  "share_title_myself"?: string;
  "share_title_other"?: string;
  "share_url"?: string;
  [key: string]: unknown;
};
  "share_qrcode_uri"?: string;
  "shield_comment_notice"?: number;
  "shield_digg_notice"?: number;
  "shield_edit_field_info"?: unknown;
  "shield_follow_notice"?: number;
  "short_id"?: string;
  "show_image_bubble"?: boolean;
  "signature"?: string;
  "special_account"?: {
  "special_account_list"?: unknown;
  [key: string]: unknown;
};
  "special_lock"?: number;
  "status"?: number;
  "stitch_setting"?: number;
  "story_status"?: number;
  "total_favorited"?: number;
  "tw_expire_time"?: number;
  "twitter_id"?: string;
  "twitter_name"?: string;
  "type_label"?: unknown;
  "uid"?: string;
  "unique_id"?: string;
  "unique_id_modify_time"?: number;
  "user_canceled"?: boolean;
  "user_mode"?: number;
  "user_now_pack_info"?: {
  [key: string]: unknown;
};
  "user_period"?: number;
  "user_profile_guide"?: unknown;
  "user_rate"?: number;
  "user_spark_info"?: {
  [key: string]: unknown;
};
  "user_tags"?: unknown;
  "verification_type"?: number;
  "verify_info"?: string;
  "video_icon"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<unknown>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "white_cover_url"?: unknown;
  "with_commerce_entry"?: boolean;
  "with_shop_entry"?: boolean;
  "youtube_channel_id"?: string;
  "youtube_channel_title"?: string;
  "youtube_expire_time"?: number;
  [key: string]: unknown;
}>;
  "has_more"?: boolean;
  "log_pb"?: {
  "impr_id"?: string;
  [key: string]: unknown;
};
  "max_time"?: number;
  "min_time"?: number;
  "myself_user_id"?: string;
  "next_page_token"?: string;
  "offset"?: number;
  "status_code"?: number;
  "status_msg"?: string;
  "total"?: number;
  [key: string]: unknown;
}) | ({
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "followers"?: Array<{
  "create_time"?: number;
  "follower_count"?: number;
  "following_count"?: number;
  "language"?: string;
  "nickname"?: string;
  "region"?: string;
  "sec_uid"?: string;
  "signature"?: string;
  "uid"?: string;
  "unique_id"?: string;
  "avatar_medium"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  [key: string]: unknown;
}>;
  "min_time"?: number;
  "total"?: number;
  [key: string]: unknown;
});

export type GetV1TiktokSearchUsersParams = {
  "query": string;
  "cursor"?: number;
  "trim"?: boolean;
};

export type GetV1TiktokSearchUsersResponse = ({
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "cursor"?: number;
  "users"?: Array<{
  "challenges"?: unknown;
  "effects"?: unknown;
  "items"?: unknown;
  "mix_list"?: unknown;
  "musics"?: unknown;
  "position"?: unknown;
  "uniqid_position"?: unknown;
  "user_info"?: {
  "accept_private_policy"?: boolean;
  "account_labels"?: unknown;
  "ad_cover_url"?: unknown;
  "advance_feature_item_order"?: unknown;
  "advanced_feature_info"?: unknown;
  "authority_status"?: number;
  "avatar_168x168"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "avatar_300x300"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "avatar_larger"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "avatar_medium"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "avatar_thumb"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "avatar_uri"?: string;
  "aweme_count"?: number;
  "block_status"?: number;
  "bold_fields"?: unknown;
  "can_message_follow_status_list"?: Array<number>;
  "can_set_geofencing"?: unknown;
  "cha_list"?: unknown;
  "comment_filter_status"?: number;
  "comment_setting"?: number;
  "commerce_user_level"?: number;
  "cover_url"?: unknown;
  "custom_verify"?: string;
  "cv_level"?: string;
  "download_prompt_ts"?: number;
  "enable_direct_message"?: boolean;
  "enabled_filter_all_comments"?: boolean;
  "enterprise_verify_reason"?: string;
  "events"?: unknown;
  "fake_data_info"?: {
  [key: string]: unknown;
};
  "fb_expire_time"?: number;
  "follow_status"?: number;
  "follower_count"?: number;
  "follower_status"?: number;
  "followers_detail"?: unknown;
  "following_count"?: number;
  "friends_status"?: number;
  "geofencing"?: unknown;
  "hide_search"?: boolean;
  "homepage_bottom_toast"?: unknown;
  "ins_id"?: string;
  "is_ad_fake"?: boolean;
  "is_block"?: boolean;
  "is_discipline_member"?: boolean;
  "is_mute"?: number;
  "is_mute_lives"?: number;
  "is_mute_non_story_post"?: number;
  "is_mute_story"?: number;
  "is_private_account"?: number;
  "is_star"?: boolean;
  "item_list"?: unknown;
  "live_agreement"?: number;
  "live_commerce"?: boolean;
  "live_verify"?: number;
  "mention_status"?: number;
  "mutual_relation_avatars"?: unknown;
  "name_field"?: string;
  "need_points"?: unknown;
  "need_recommend"?: number;
  "nickname"?: string;
  "original_musician"?: {
  "digg_count"?: number;
  "music_count"?: number;
  "music_used_count"?: number;
  "new_release_clip_ids"?: unknown;
  [key: string]: unknown;
};
  "platform_sync_info"?: unknown;
  "prevent_download"?: boolean;
  "relative_users"?: unknown;
  "reply_with_video_flag"?: number;
  "room_id"?: number;
  "room_id_str"?: string;
  "search_highlight"?: unknown;
  "search_user_desc"?: string;
  "search_user_name"?: string;
  "sec_uid"?: string;
  "secret"?: number;
  "shield_comment_notice"?: number;
  "shield_digg_notice"?: number;
  "shield_edit_field_info"?: unknown;
  "shield_follow_notice"?: number;
  "short_id"?: string;
  "show_image_bubble"?: boolean;
  "special_account"?: {
  "special_account_list"?: unknown;
  [key: string]: unknown;
};
  "special_lock"?: number;
  "status"?: number;
  "stitch_setting"?: number;
  "story_status"?: number;
  "total_favorited"?: number;
  "type_label"?: unknown;
  "uid"?: string;
  "unique_id"?: string;
  "user_canceled"?: boolean;
  "user_mode"?: number;
  "user_now_pack_info"?: {
  [key: string]: unknown;
};
  "user_period"?: number;
  "user_profile_guide"?: unknown;
  "user_rate"?: number;
  "user_spark_info"?: {
  [key: string]: unknown;
};
  "user_tags"?: unknown;
  "verification_type"?: number;
  "verify_info"?: string;
  "video_icon"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<unknown>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "white_cover_url"?: unknown;
  "with_commerce_entry"?: boolean;
  [key: string]: unknown;
};
  [key: string]: unknown;
}>;
  [key: string]: unknown;
}) | ({
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "users"?: Array<{
  "follower_count"?: number;
  "following_count"?: number;
  "nickname"?: string;
  "sec_uid"?: string;
  "uid"?: string;
  "unique_id"?: string;
  "avatar_medium"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  [key: string]: unknown;
}>;
  "cursor"?: number;
  [key: string]: unknown;
});

export type GetV1TiktokSearchSuggestionsParams = {
  "query": string;
  "region"?: string;
};

export type GetV1TiktokSearchSuggestionsResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "suggestions"?: Array<{
  "text"?: string;
  "position"?: number;
  "language"?: string;
  "score"?: number;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};

export type GetV1TiktokSearchHashtagParams = {
  "hashtag": string;
  "region"?: string;
  "cursor"?: number;
  "trim"?: boolean;
};

export type GetV1TiktokSearchHashtagResponse = ({
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "aweme_list"?: Array<{
  "add_yours_info"?: {
  "video_source"?: number;
  [key: string]: unknown;
};
  "added_sound_music_info"?: {
  "album"?: string;
  "artists"?: Array<{
  "avatar"?: {
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  [key: string]: unknown;
};
  "enter_type"?: number;
  "follow_status"?: number;
  "follower_status"?: number;
  "handle"?: string;
  "is_block"?: boolean;
  "is_blocked"?: boolean;
  "is_private_account"?: boolean;
  "is_verified"?: boolean;
  "is_visible"?: boolean;
  "nick_name"?: string;
  "sec_uid"?: string;
  "status"?: number;
  "uid"?: string;
  [key: string]: unknown;
}>;
  "audition_duration"?: number;
  "author"?: string;
  "author_deleted"?: boolean;
  "author_position"?: unknown;
  "avatar_medium"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "avatar_thumb"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "binded_challenge_id"?: number;
  "can_not_reuse"?: boolean;
  "collect_stat"?: number;
  "commercial_right_type"?: number;
  "cover_large"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "cover_medium"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "cover_thumb"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "dmv_auto_show"?: boolean;
  "duration"?: number;
  "duration_high_precision"?: {
  "audition_duration_precision"?: number;
  "duration_precision"?: number;
  "shoot_duration_precision"?: number;
  "video_duration_precision"?: number;
  [key: string]: unknown;
};
  "external_song_info"?: Array<unknown>;
  "extra"?: string;
  "has_commerce_right"?: boolean;
  "id"?: number;
  "id_str"?: string;
  "is_audio_url_with_cookie"?: boolean;
  "is_author_artist"?: boolean;
  "is_commerce_music"?: boolean;
  "is_matched_metadata"?: boolean;
  "is_original"?: boolean;
  "is_original_sound"?: boolean;
  "is_pgc"?: boolean;
  "is_play_music"?: boolean;
  "is_shooting_allow"?: boolean;
  "language"?: string;
  "log_extra"?: string;
  "lyric_short_position"?: unknown;
  "matched_song"?: {
  "author"?: string;
  "chorus_info"?: {
  "duration_ms"?: number;
  "start_ms"?: number;
  [key: string]: unknown;
};
  "cover_medium"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "full_duration"?: number;
  "h5_url"?: string;
  "id"?: string;
  "performers"?: unknown;
  "title"?: string;
  [key: string]: unknown;
};
  "meme_song_info"?: {
  [key: string]: unknown;
};
  "mid"?: string;
  "multi_bit_rate_play_info"?: unknown;
  "music_release_info"?: {
  "group_release_date"?: number;
  "is_new_release_song"?: boolean;
  [key: string]: unknown;
};
  "mute_share"?: boolean;
  "offline_desc"?: string;
  "owner_handle"?: string;
  "owner_nickname"?: string;
  "play_url"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "position"?: unknown;
  "prevent_download"?: boolean;
  "preview_end_time"?: number;
  "preview_start_time"?: number;
  "recommend_status"?: number;
  "search_highlight"?: unknown;
  "shoot_duration"?: number;
  "source_platform"?: number;
  "status"?: number;
  "strong_beat_url"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "style_value"?: Array<number>;
  "tag_list"?: unknown;
  "theme_value"?: Array<number>;
  "title"?: string;
  "tt_to_dsp_song_infos"?: unknown;
  "uncert_artists"?: unknown;
  "user_count"?: number;
  "video_duration"?: number;
  [key: string]: unknown;
};
  "aigc_info"?: {
  "aigc_label_type"?: number;
  "created_by_ai"?: boolean;
  [key: string]: unknown;
};
  "anchors"?: Array<{
  "actions"?: Array<{
  "action_type"?: number;
  "icon"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "schema"?: string;
  [key: string]: unknown;
}>;
  "anchor_strong"?: unknown;
  "component_key"?: string;
  "description"?: string;
  "extra"?: string;
  "icon"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "id"?: string;
  "keyword"?: string;
  "log_extra"?: string;
  "thumbnail"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "type"?: number;
  [key: string]: unknown;
}>;
  "anchors_extras"?: string;
  "animated_image_info"?: {
  "effect"?: number;
  "type"?: number;
  [key: string]: unknown;
};
  "author"?: {
  "accept_private_policy"?: boolean;
  "account_labels"?: unknown;
  "account_region"?: string;
  "ad_cover_url"?: unknown;
  "advance_feature_item_order"?: unknown;
  "advanced_feature_info"?: unknown;
  "apple_account"?: number;
  "authority_status"?: number;
  "avatar_168x168"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "avatar_300x300"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "avatar_larger"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "avatar_medium"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "avatar_thumb"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "avatar_uri"?: string;
  "aweme_count"?: number;
  "bind_phone"?: string;
  "bold_fields"?: unknown;
  "can_message_follow_status_list"?: Array<number>;
  "can_set_geofencing"?: unknown;
  "cha_list"?: unknown;
  "comment_filter_status"?: number;
  "comment_setting"?: number;
  "commerce_user_level"?: number;
  "cover_url"?: Array<unknown>;
  "create_time"?: number;
  "custom_verify"?: string;
  "cv_level"?: string;
  "download_prompt_ts"?: number;
  "download_setting"?: number;
  "duet_setting"?: number;
  "enabled_filter_all_comments"?: boolean;
  "enterprise_verify_reason"?: string;
  "events"?: unknown;
  "fake_data_info"?: {
  [key: string]: unknown;
};
  "favoriting_count"?: number;
  "fb_expire_time"?: number;
  "follow_status"?: number;
  "follower_count"?: number;
  "follower_status"?: number;
  "followers_detail"?: unknown;
  "following_count"?: number;
  "friends_status"?: number;
  "gender"?: number;
  "geofencing"?: unknown;
  "google_account"?: string;
  "has_email"?: boolean;
  "has_facebook_token"?: boolean;
  "has_insights"?: boolean;
  "has_orders"?: boolean;
  "has_twitter_token"?: boolean;
  "has_youtube_token"?: boolean;
  "hide_search"?: boolean;
  "homepage_bottom_toast"?: unknown;
  "ins_id"?: string;
  "is_ad_fake"?: boolean;
  "is_block"?: boolean;
  "is_discipline_member"?: boolean;
  "is_mute"?: number;
  "is_phone_binded"?: boolean;
  "is_star"?: boolean;
  "item_list"?: unknown;
  "language"?: string;
  "live_agreement"?: number;
  "live_commerce"?: boolean;
  "live_verify"?: number;
  "mention_status"?: number;
  "mutual_relation_avatars"?: unknown;
  "need_points"?: unknown;
  "need_recommend"?: number;
  "nickname"?: string;
  "platform_sync_info"?: unknown;
  "prevent_download"?: boolean;
  "react_setting"?: number;
  "region"?: string;
  "relative_users"?: unknown;
  "reply_with_video_flag"?: number;
  "room_id"?: number;
  "search_highlight"?: unknown;
  "sec_uid"?: string;
  "secret"?: number;
  "share_info"?: {
  "now_invitation_card_image_urls"?: unknown;
  "share_desc"?: string;
  "share_desc_info"?: string;
  "share_qrcode_url"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<unknown>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "share_title"?: string;
  "share_title_myself"?: string;
  "share_title_other"?: string;
  "share_url"?: string;
  [key: string]: unknown;
};
  "share_qrcode_uri"?: string;
  "shield_comment_notice"?: number;
  "shield_digg_notice"?: number;
  "shield_edit_field_info"?: unknown;
  "shield_follow_notice"?: number;
  "short_id"?: string;
  "show_image_bubble"?: boolean;
  "signature"?: string;
  "special_account"?: {
  "special_account_list"?: unknown;
  [key: string]: unknown;
};
  "special_lock"?: number;
  "status"?: number;
  "stitch_setting"?: number;
  "total_favorited"?: number;
  "tw_expire_time"?: number;
  "twitter_id"?: string;
  "twitter_name"?: string;
  "type_label"?: unknown;
  "uid"?: string;
  "unique_id"?: string;
  "unique_id_modify_time"?: number;
  "user_canceled"?: boolean;
  "user_mode"?: number;
  "user_now_pack_info"?: {
  [key: string]: unknown;
};
  "user_period"?: number;
  "user_profile_guide"?: unknown;
  "user_rate"?: number;
  "user_spark_info"?: {
  [key: string]: unknown;
};
  "user_tags"?: unknown;
  "verification_type"?: number;
  "verify_info"?: string;
  "video_icon"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<unknown>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "white_cover_url"?: unknown;
  "with_commerce_entry"?: boolean;
  "with_shop_entry"?: boolean;
  "youtube_channel_id"?: string;
  "youtube_channel_title"?: string;
  "youtube_expire_time"?: number;
  [key: string]: unknown;
};
  "author_user_id"?: number;
  "aweme_acl"?: {
  "download_general"?: {
  "code"?: number;
  "mute"?: boolean;
  "show_type"?: number;
  "transcode"?: number;
  [key: string]: unknown;
};
  "download_mask_panel"?: {
  "code"?: number;
  "mute"?: boolean;
  "show_type"?: number;
  "transcode"?: number;
  [key: string]: unknown;
};
  "platform_list"?: unknown;
  "press_action_list"?: unknown;
  "share_action_list"?: unknown;
  "share_general"?: {
  "code"?: number;
  "mute"?: boolean;
  "show_type"?: number;
  "transcode"?: number;
  [key: string]: unknown;
};
  "share_list_status"?: number;
  [key: string]: unknown;
};
  "aweme_id"?: string;
  "aweme_type"?: number;
  "banners"?: unknown;
  "behind_the_song_music_ids"?: unknown;
  "behind_the_song_video_music_ids"?: unknown;
  "bodydance_score"?: number;
  "branded_content_accounts"?: unknown;
  "cc_template_info"?: {
  "author_name"?: string;
  "clip_count"?: number;
  "desc"?: string;
  "duration_milliseconds"?: number;
  "related_music_id"?: string;
  "template_id"?: string;
  [key: string]: unknown;
};
  "cha_list"?: Array<{
  "author"?: {
  "account_labels"?: unknown;
  "ad_cover_url"?: unknown;
  "advance_feature_item_order"?: unknown;
  "advanced_feature_info"?: unknown;
  "bold_fields"?: unknown;
  "can_message_follow_status_list"?: unknown;
  "can_set_geofencing"?: unknown;
  "cha_list"?: unknown;
  "cover_url"?: unknown;
  "events"?: unknown;
  "followers_detail"?: unknown;
  "geofencing"?: unknown;
  "homepage_bottom_toast"?: unknown;
  "item_list"?: unknown;
  "mutual_relation_avatars"?: unknown;
  "need_points"?: unknown;
  "platform_sync_info"?: unknown;
  "relative_users"?: unknown;
  "search_highlight"?: unknown;
  "shield_edit_field_info"?: unknown;
  "type_label"?: unknown;
  "user_profile_guide"?: unknown;
  "user_tags"?: unknown;
  "white_cover_url"?: unknown;
  [key: string]: unknown;
};
  "banner_list"?: unknown;
  "cha_attrs"?: unknown;
  "cha_name"?: string;
  "cid"?: string;
  "collect_stat"?: number;
  "connect_music"?: Array<unknown>;
  "desc"?: string;
  "extra_attr"?: {
  "is_live"?: boolean;
  [key: string]: unknown;
};
  "hashtag_profile"?: string;
  "is_challenge"?: number;
  "is_commerce"?: boolean;
  "is_pgcshow"?: boolean;
  "schema"?: string;
  "search_highlight"?: unknown;
  "share_info"?: {
  "bool_persist"?: number;
  "now_invitation_card_image_urls"?: unknown;
  "share_desc"?: string;
  "share_desc_info"?: string;
  "share_quote"?: string;
  "share_signature_desc"?: string;
  "share_signature_url"?: string;
  "share_title"?: string;
  "share_title_myself"?: string;
  "share_title_other"?: string;
  "share_url"?: string;
  [key: string]: unknown;
};
  "show_items"?: unknown;
  "sub_type"?: number;
  "type"?: number;
  "use_count"?: number;
  "user_count"?: number;
  "view_count"?: number;
  [key: string]: unknown;
}>;
  "challenge_position"?: unknown;
  "cmt_swt"?: boolean;
  "collect_stat"?: number;
  "comment_config"?: {
  "emoji_recommend_list"?: unknown;
  "long_press_recommend_list"?: unknown;
  "preload"?: {
  "preds"?: string;
  "type"?: number;
  [key: string]: unknown;
};
  "quick_comment"?: {
  "enabled"?: boolean;
  [key: string]: unknown;
};
  "quick_comment_emoji_recommend_list"?: unknown;
  [key: string]: unknown;
};
  "comment_topbar_info"?: unknown;
  "commerce_config_data"?: unknown;
  "commerce_info"?: {
  "adv_promotable"?: boolean;
  "auction_ad_invited"?: boolean;
  "branded_content_type"?: number;
  "with_comment_filter_words"?: boolean;
  [key: string]: unknown;
};
  "content_desc"?: string;
  "content_desc_extra"?: Array<unknown>;
  "content_model"?: {
  "custom_biz"?: {
  "aweme_trace"?: string;
  [key: string]: unknown;
};
  "standard_biz"?: {
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "cover_labels"?: unknown;
  "create_time"?: number;
  "creation_info"?: {
  "creation_used_functions"?: Array<unknown>;
  [key: string]: unknown;
};
  "desc"?: string;
  "desc_language"?: string;
  "disable_search_trending_bar"?: boolean;
  "distance"?: string;
  "distribute_type"?: number;
  "follow_up_publish_from_id"?: number;
  "geofencing"?: unknown;
  "geofencing_regions"?: unknown;
  "green_screen_materials"?: unknown;
  "group_id"?: string;
  "group_id_list"?: {
  "GroupdIdList0"?: unknown;
  "GroupdIdList1"?: unknown;
  [key: string]: unknown;
};
  "has_danmaku"?: boolean;
  "has_promote_entry"?: number;
  "has_vs_entry"?: boolean;
  "have_dashboard"?: boolean;
  "hybrid_label"?: unknown;
  "image_infos"?: unknown;
  "interact_permission"?: {
  "allow_adding_as_post"?: {
  "status"?: number;
  [key: string]: unknown;
};
  "allow_adding_to_story"?: number;
  "allow_create_sticker"?: {
  "status"?: number;
  [key: string]: unknown;
};
  "allow_story_switch_to_post"?: {
  [key: string]: unknown;
};
  "duet"?: number;
  "duet_privacy_setting"?: number;
  "stitch"?: number;
  "stitch_privacy_setting"?: number;
  "upvote"?: number;
  [key: string]: unknown;
};
  "interaction_stickers"?: unknown;
  "is_ads"?: boolean;
  "is_description_translatable"?: boolean;
  "is_hash_tag"?: number;
  "is_nff_or_nr"?: boolean;
  "is_on_this_day"?: number;
  "is_pgcshow"?: boolean;
  "is_preview"?: number;
  "is_relieve"?: boolean;
  "is_text_sticker_translatable"?: boolean;
  "is_title_translatable"?: boolean;
  "is_top"?: number;
  "is_vr"?: boolean;
  "item_comment_settings"?: number;
  "item_duet"?: number;
  "item_react"?: number;
  "item_stitch"?: number;
  "label_top"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "label_top_text"?: unknown;
  "long_video"?: unknown;
  "main_arch_common"?: string;
  "mask_infos"?: Array<unknown>;
  "misc_info"?: string;
  "muf_comment_info_v2"?: unknown;
  "music"?: {
  "album"?: string;
  "artists"?: Array<{
  "avatar"?: {
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  [key: string]: unknown;
};
  "enter_type"?: number;
  "follow_status"?: number;
  "follower_status"?: number;
  "handle"?: string;
  "is_block"?: boolean;
  "is_blocked"?: boolean;
  "is_private_account"?: boolean;
  "is_verified"?: boolean;
  "is_visible"?: boolean;
  "nick_name"?: string;
  "sec_uid"?: string;
  "status"?: number;
  "uid"?: string;
  [key: string]: unknown;
}>;
  "audition_duration"?: number;
  "author"?: string;
  "author_deleted"?: boolean;
  "author_position"?: unknown;
  "avatar_medium"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "avatar_thumb"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "binded_challenge_id"?: number;
  "can_not_reuse"?: boolean;
  "collect_stat"?: number;
  "commercial_right_type"?: number;
  "cover_large"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "cover_medium"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "cover_thumb"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "dmv_auto_show"?: boolean;
  "duration"?: number;
  "duration_high_precision"?: {
  "audition_duration_precision"?: number;
  "duration_precision"?: number;
  "shoot_duration_precision"?: number;
  "video_duration_precision"?: number;
  [key: string]: unknown;
};
  "external_song_info"?: Array<unknown>;
  "extra"?: string;
  "has_commerce_right"?: boolean;
  "id"?: number;
  "id_str"?: string;
  "is_audio_url_with_cookie"?: boolean;
  "is_author_artist"?: boolean;
  "is_commerce_music"?: boolean;
  "is_matched_metadata"?: boolean;
  "is_original"?: boolean;
  "is_original_sound"?: boolean;
  "is_pgc"?: boolean;
  "is_play_music"?: boolean;
  "is_shooting_allow"?: boolean;
  "language"?: string;
  "log_extra"?: string;
  "lyric_short_position"?: unknown;
  "matched_song"?: {
  "author"?: string;
  "chorus_info"?: {
  "duration_ms"?: number;
  "start_ms"?: number;
  [key: string]: unknown;
};
  "cover_medium"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "full_duration"?: number;
  "h5_url"?: string;
  "id"?: string;
  "performers"?: unknown;
  "title"?: string;
  [key: string]: unknown;
};
  "meme_song_info"?: {
  [key: string]: unknown;
};
  "mid"?: string;
  "multi_bit_rate_play_info"?: unknown;
  "music_release_info"?: {
  "group_release_date"?: number;
  "is_new_release_song"?: boolean;
  [key: string]: unknown;
};
  "mute_share"?: boolean;
  "offline_desc"?: string;
  "owner_handle"?: string;
  "owner_nickname"?: string;
  "play_url"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "position"?: unknown;
  "prevent_download"?: boolean;
  "preview_end_time"?: number;
  "preview_start_time"?: number;
  "recommend_status"?: number;
  "search_highlight"?: unknown;
  "shoot_duration"?: number;
  "source_platform"?: number;
  "status"?: number;
  "strong_beat_url"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "style_value"?: Array<number>;
  "tag_list"?: unknown;
  "theme_value"?: Array<number>;
  "title"?: string;
  "tt_to_dsp_song_infos"?: unknown;
  "uncert_artists"?: unknown;
  "user_count"?: number;
  "video_duration"?: number;
  [key: string]: unknown;
};
  "music_begin_time_in_ms"?: number;
  "music_selected_from"?: string;
  "music_title_style"?: number;
  "music_volume"?: string;
  "need_trim_step"?: boolean;
  "need_vs_entry"?: boolean;
  "nickname_position"?: unknown;
  "no_selected_music"?: boolean;
  "operator_boost_info"?: unknown;
  "origin_comment_ids"?: unknown;
  "origin_volume"?: string;
  "original_client_text"?: {
  "markup_text"?: string;
  "text_extra"?: Array<{
  "hashtag_id"?: string;
  "hashtag_name"?: string;
  "is_commerce"?: boolean;
  "sec_uid"?: string;
  "tag_id"?: string;
  "type"?: number;
  "user_id"?: string;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  "picked_users"?: Array<unknown>;
  "playlist_blocked"?: boolean;
  "poi_re_tag_signal"?: number;
  "position"?: unknown;
  "prevent_download"?: boolean;
  "products_info"?: unknown;
  "promote_capcut_toggle"?: number;
  "promote_icon_text"?: string;
  "promote_toast"?: string;
  "promote_toast_key"?: string;
  "question_list"?: unknown;
  "quick_reply_emojis"?: Array<string>;
  "rate"?: number;
  "reference_tts_voice_ids"?: unknown;
  "reference_voice_filter_ids"?: unknown;
  "region"?: string;
  "risk_infos"?: {
  "content"?: string;
  "risk_sink"?: boolean;
  "type"?: number;
  "vote"?: boolean;
  "warn"?: boolean;
  [key: string]: unknown;
};
  "search_highlight"?: unknown;
  "share_info"?: {
  "bool_persist"?: number;
  "now_invitation_card_image_urls"?: unknown;
  "share_desc"?: string;
  "share_desc_info"?: string;
  "share_link_desc"?: string;
  "share_quote"?: string;
  "share_signature_desc"?: string;
  "share_signature_url"?: string;
  "share_title"?: string;
  "share_title_myself"?: string;
  "share_title_other"?: string;
  "share_url"?: string;
  "whatsapp_desc"?: string;
  [key: string]: unknown;
};
  "share_url"?: string;
  "sort_label"?: string;
  "statistics"?: {
  "aweme_id"?: string;
  "collect_count"?: number;
  "comment_count"?: number;
  "digg_count"?: number;
  "download_count"?: number;
  "forward_count"?: number;
  "lose_comment_count"?: number;
  "lose_count"?: number;
  "play_count"?: number;
  "repost_count"?: number;
  "share_count"?: number;
  "whatsapp_share_count"?: number;
  [key: string]: unknown;
};
  "status"?: {
  "allow_comment"?: boolean;
  "allow_share"?: boolean;
  "aweme_id"?: string;
  "download_status"?: number;
  "in_reviewing"?: boolean;
  "is_delete"?: boolean;
  "is_prohibited"?: boolean;
  "private_status"?: number;
  "review_result"?: {
  "review_status"?: number;
  [key: string]: unknown;
};
  "reviewed"?: number;
  "self_see"?: boolean;
  [key: string]: unknown;
};
  "sticker_detail"?: {
  "attributions"?: unknown;
  "children"?: unknown;
  "icon_url"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "id"?: string;
  "linked_anchors"?: unknown;
  "name"?: string;
  "owner_id"?: string;
  "sec_uid"?: string;
  "tags"?: unknown;
  [key: string]: unknown;
};
  "stickers"?: string;
  "suggest_words"?: {
  "suggest_words"?: Array<{
  "hint_text"?: string;
  "qrec_virtual_enable"?: string;
  "scene"?: string;
  "words"?: Array<{
  "penetrate_info"?: string;
  "word"?: string;
  "word_id"?: string;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  "support_danmaku"?: boolean;
  "text_extra"?: Array<{
  "end"?: number;
  "hashtag_id"?: string;
  "hashtag_name"?: string;
  "is_commerce"?: boolean;
  "sec_uid"?: string;
  "start"?: number;
  "type"?: number;
  "user_id"?: string;
  [key: string]: unknown;
}>;
  "text_sticker_major_lang"?: string;
  "title_language"?: string;
  "ttec_suggest_words"?: {
  "ttec_suggest_words"?: unknown;
  [key: string]: unknown;
};
  "tts_voice_ids"?: unknown;
  "ttt_product_recall_type"?: number;
  "uniqid_position"?: unknown;
  "used_full_song"?: boolean;
  "user_digged"?: number;
  "video"?: {
  "CoverTsp"?: number;
  "ai_dynamic_cover"?: {
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  [key: string]: unknown;
};
  "ai_dynamic_cover_bak"?: {
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  [key: string]: unknown;
};
  "animated_cover"?: {
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  [key: string]: unknown;
};
  "big_thumbs"?: Array<unknown>;
  "bit_rate"?: Array<{
  "HDR_bit"?: string;
  "HDR_type"?: string;
  "bit_rate"?: number;
  "dub_infos"?: unknown;
  "fps"?: number;
  "gear_name"?: string;
  "is_bytevc1"?: number;
  "play_addr"?: {
  "data_size"?: number;
  "file_cs"?: string;
  "file_hash"?: string;
  "height"?: number;
  "uri"?: string;
  "url_key"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "quality_type"?: number;
  "video_extra"?: string;
  [key: string]: unknown;
}>;
  "bit_rate_audio"?: Array<unknown>;
  "cdn_url_expired"?: number;
  "cla_info"?: {
  "caption_infos"?: unknown;
  "captions_type"?: number;
  "creator_edited_caption_id"?: number;
  "enable_auto_caption"?: number;
  "has_original_audio"?: number;
  "hide_original_caption"?: boolean;
  "no_caption_reason"?: number;
  "vertical_positions"?: unknown;
  [key: string]: unknown;
};
  "cover"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "cover_is_custom"?: boolean;
  "download_addr"?: {
  "data_size"?: number;
  "file_cs"?: string;
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "duration"?: number;
  "dynamic_cover"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "has_watermark"?: boolean;
  "height"?: number;
  "is_bytevc1"?: number;
  "is_callback"?: boolean;
  "meta"?: string;
  "misc_download_addrs"?: string;
  "need_set_token"?: boolean;
  "origin_cover"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "play_addr"?: {
  "data_size"?: number;
  "file_cs"?: string;
  "file_hash"?: string;
  "height"?: number;
  "uri"?: string;
  "url_key"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "play_addr_bytevc1"?: {
  "data_size"?: number;
  "file_cs"?: string;
  "file_hash"?: string;
  "height"?: number;
  "uri"?: string;
  "url_key"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "play_addr_h264"?: {
  "data_size"?: number;
  "file_cs"?: string;
  "file_hash"?: string;
  "height"?: number;
  "uri"?: string;
  "url_key"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "ratio"?: string;
  "source_HDR_type"?: number;
  "tags"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "video_control"?: {
  "allow_download"?: boolean;
  "allow_duet"?: boolean;
  "allow_dynamic_wallpaper"?: boolean;
  "allow_music"?: boolean;
  "allow_react"?: boolean;
  "allow_stitch"?: boolean;
  "draft_progress_bar"?: number;
  "prevent_download_type"?: number;
  "share_type"?: number;
  "show_progress_bar"?: number;
  "timer_status"?: number;
  [key: string]: unknown;
};
  "video_labels"?: Array<unknown>;
  "video_text"?: Array<unknown>;
  "voice_filter_ids"?: unknown;
  "with_promotional_music"?: boolean;
  "without_watermark"?: boolean;
  "is_eligible_for_commission"?: boolean;
  "is_paid_partnership"?: boolean;
  "create_time_utc"?: string;
  "url"?: string;
  "shop_product_url"?: string;
  [key: string]: unknown;
}>;
  "cursor"?: number;
  "extra"?: {
  "fatal_item_ids"?: Array<unknown>;
  "logid"?: string;
  "now"?: number;
  [key: string]: unknown;
};
  "has_more"?: number;
  "log_pb"?: {
  "impr_id"?: string;
  [key: string]: unknown;
};
  "status_code"?: number;
  "status_msg"?: string;
  [key: string]: unknown;
}) | ({
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "aweme_list"?: Array<{
  "aweme_id"?: string;
  "desc"?: string;
  "desc_language"?: string;
  "region"?: string;
  "statistics"?: {
  "aweme_id"?: string;
  "collect_count"?: number;
  "comment_count"?: number;
  "digg_count"?: number;
  "download_count"?: number;
  "forward_count"?: number;
  "lose_comment_count"?: number;
  "lose_count"?: number;
  "play_count"?: number;
  "repost_count"?: number;
  "share_count"?: number;
  "whatsapp_share_count"?: number;
  [key: string]: unknown;
};
  "video"?: {
  "CoverTsp"?: number;
  "ai_dynamic_cover"?: {
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  [key: string]: unknown;
};
  "ai_dynamic_cover_bak"?: {
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  [key: string]: unknown;
};
  "animated_cover"?: {
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  [key: string]: unknown;
};
  "big_thumbs"?: Array<unknown>;
  "bit_rate"?: Array<{
  "HDR_bit"?: string;
  "HDR_type"?: string;
  "bit_rate"?: number;
  "dub_infos"?: unknown;
  "fid_profile_labels"?: string;
  "fps"?: number;
  "gear_name"?: string;
  "is_bytevc1"?: number;
  "play_addr"?: {
  "data_size"?: number;
  "file_cs"?: string;
  "file_hash"?: string;
  "height"?: number;
  "uri"?: string;
  "url_key"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "quality_type"?: number;
  "video_extra"?: string;
  [key: string]: unknown;
}>;
  "bit_rate_audio"?: Array<unknown>;
  "cdn_url_expired"?: number;
  "cla_info"?: {
  "caption_infos"?: unknown;
  "captions_type"?: number;
  "creator_edited_caption_id"?: number;
  "enable_auto_caption"?: number;
  "has_original_audio"?: number;
  "hide_original_caption"?: boolean;
  "no_caption_reason"?: number;
  "vertical_positions"?: unknown;
  [key: string]: unknown;
};
  "cover"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "cover_is_custom"?: boolean;
  "did_profile_labels"?: string;
  "download_addr"?: {
  "data_size"?: number;
  "file_cs"?: string;
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "download_no_watermark_addr"?: {
  "data_size"?: number;
  "file_cs"?: string;
  "file_hash"?: string;
  "height"?: number;
  "uri"?: string;
  "url_key"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "duration"?: number;
  "dynamic_cover"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "has_watermark"?: boolean;
  "height"?: number;
  "is_bytevc1"?: number;
  "is_callback"?: boolean;
  "meta"?: string;
  "misc_download_addrs"?: string;
  "need_set_token"?: boolean;
  "origin_cover"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "play_addr"?: {
  "data_size"?: number;
  "file_cs"?: string;
  "file_hash"?: string;
  "height"?: number;
  "uri"?: string;
  "url_key"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "play_addr_bytevc1"?: {
  "data_size"?: number;
  "file_cs"?: string;
  "file_hash"?: string;
  "height"?: number;
  "uri"?: string;
  "url_key"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "play_addr_h264"?: {
  "data_size"?: number;
  "file_cs"?: string;
  "file_hash"?: string;
  "height"?: number;
  "uri"?: string;
  "url_key"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "ratio"?: string;
  "source_HDR_type"?: number;
  "tags"?: unknown;
  "vid_profile_labels"?: string;
  "width"?: number;
  [key: string]: unknown;
};
  "author"?: {
  "accept_private_policy"?: boolean;
  "account_labels"?: unknown;
  "account_region"?: string;
  "ad_cover_url"?: unknown;
  "advance_feature_item_order"?: unknown;
  "advanced_feature_info"?: unknown;
  "apple_account"?: number;
  "authority_status"?: number;
  "avatar_168x168"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "avatar_300x300"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "avatar_larger"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "avatar_medium"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "avatar_thumb"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "avatar_uri"?: string;
  "aweme_count"?: number;
  "bind_phone"?: string;
  "bold_fields"?: unknown;
  "can_message_follow_status_list"?: Array<number>;
  "can_set_geofencing"?: unknown;
  "cha_list"?: unknown;
  "comment_filter_status"?: number;
  "comment_setting"?: number;
  "commerce_user_level"?: number;
  "cover_url"?: Array<unknown>;
  "create_time"?: number;
  "custom_verify"?: string;
  "cv_level"?: string;
  "download_prompt_ts"?: number;
  "download_setting"?: number;
  "duet_setting"?: number;
  "enabled_filter_all_comments"?: boolean;
  "enterprise_verify_reason"?: string;
  "events"?: unknown;
  "fake_data_info"?: {
  [key: string]: unknown;
};
  "favoriting_count"?: number;
  "fb_expire_time"?: number;
  "follow_status"?: number;
  "follower_count"?: number;
  "follower_status"?: number;
  "followers_detail"?: unknown;
  "following_count"?: number;
  "friends_status"?: number;
  "gender"?: number;
  "geofencing"?: unknown;
  "google_account"?: string;
  "has_email"?: boolean;
  "has_facebook_token"?: boolean;
  "has_insights"?: boolean;
  "has_orders"?: boolean;
  "has_twitter_token"?: boolean;
  "has_youtube_token"?: boolean;
  "hide_search"?: boolean;
  "homepage_bottom_toast"?: unknown;
  "ins_id"?: string;
  "is_ad_fake"?: boolean;
  "is_block"?: boolean;
  "is_discipline_member"?: boolean;
  "is_mute"?: number;
  "is_mute_lives"?: number;
  "is_mute_non_story_post"?: number;
  "is_mute_story"?: number;
  "is_phone_binded"?: boolean;
  "is_star"?: boolean;
  "item_list"?: unknown;
  "language"?: string;
  "live_agreement"?: number;
  "live_commerce"?: boolean;
  "live_verify"?: number;
  "mention_status"?: number;
  "mutual_relation_avatars"?: unknown;
  "need_points"?: unknown;
  "need_recommend"?: number;
  "nickname"?: string;
  "platform_sync_info"?: unknown;
  "prevent_download"?: boolean;
  "react_setting"?: number;
  "region"?: string;
  "relative_users"?: unknown;
  "reply_with_video_flag"?: number;
  "room_id"?: number;
  "search_highlight"?: unknown;
  "sec_uid"?: string;
  "secret"?: number;
  "share_info"?: {
  "now_invitation_card_image_urls"?: unknown;
  "share_desc"?: string;
  "share_desc_info"?: string;
  "share_qrcode_url"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<unknown>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "share_title"?: string;
  "share_title_myself"?: string;
  "share_title_other"?: string;
  "share_url"?: string;
  [key: string]: unknown;
};
  "share_qrcode_uri"?: string;
  "shield_comment_notice"?: number;
  "shield_digg_notice"?: number;
  "shield_edit_field_info"?: unknown;
  "shield_follow_notice"?: number;
  "short_id"?: string;
  "show_image_bubble"?: boolean;
  "signature"?: string;
  "special_account"?: {
  "special_account_list"?: unknown;
  [key: string]: unknown;
};
  "special_lock"?: number;
  "status"?: number;
  "stitch_setting"?: number;
  "total_favorited"?: number;
  "tw_expire_time"?: number;
  "twitter_id"?: string;
  "twitter_name"?: string;
  "type_label"?: unknown;
  "uid"?: string;
  "unique_id"?: string;
  "unique_id_modify_time"?: number;
  "user_canceled"?: boolean;
  "user_mode"?: number;
  "user_now_pack_info"?: {
  [key: string]: unknown;
};
  "user_period"?: number;
  "user_profile_guide"?: unknown;
  "user_rate"?: number;
  "user_spark_info"?: {
  [key: string]: unknown;
};
  "user_tags"?: unknown;
  "verification_type"?: number;
  "verify_info"?: string;
  "video_icon"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<unknown>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "white_cover_url"?: unknown;
  "with_commerce_entry"?: boolean;
  "with_shop_entry"?: boolean;
  "youtube_channel_id"?: string;
  "youtube_channel_title"?: string;
  "youtube_expire_time"?: number;
  [key: string]: unknown;
};
  "is_eligible_for_commission"?: boolean;
  "is_paid_partnership"?: boolean;
  "create_time_utc"?: string;
  "url"?: string;
  "shop_product_url"?: string;
  [key: string]: unknown;
}>;
  "cursor"?: number;
  [key: string]: unknown;
});

export type GetV1TiktokSearchKeywordParams = {
  "query": string;
  "date_posted"?: "yesterday" | "this-week" | "this-month" | "last-3-months" | "last-6-months" | "all-time";
  "sort_by"?: "relevance" | "most-liked" | "date-posted";
  "region"?: string;
  "cursor"?: number;
  "trim"?: boolean;
};

export type GetV1TiktokSearchKeywordResponse = ({
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "cursor"?: number;
  "search_item_list"?: Array<{
  "aweme_info"?: {
  "added_sound_music_info"?: {
  "album"?: string;
  "allow_offline_music_to_detail_page"?: boolean;
  "artists"?: Array<{
  "avatar"?: {
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  [key: string]: unknown;
};
  "enter_type"?: number;
  "follow_status"?: number;
  "follower_status"?: number;
  "handle"?: string;
  "is_block"?: boolean;
  "is_blocked"?: boolean;
  "is_private_account"?: boolean;
  "is_verified"?: boolean;
  "is_visible"?: boolean;
  "nick_name"?: string;
  "sec_uid"?: string;
  "status"?: number;
  "uid"?: string;
  [key: string]: unknown;
}>;
  "audition_duration"?: number;
  "author"?: string;
  "author_deleted"?: boolean;
  "author_position"?: unknown;
  "avatar_medium"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "avatar_thumb"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "binded_challenge_id"?: number;
  "can_be_stitched"?: boolean;
  "can_not_reuse"?: boolean;
  "collect_stat"?: number;
  "commercial_right_type"?: number;
  "cover_large"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "cover_medium"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "cover_thumb"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "create_time"?: number;
  "dmv_auto_show"?: boolean;
  "duration"?: number;
  "duration_high_precision"?: {
  "audition_duration_precision"?: number;
  "duration_precision"?: number;
  "shoot_duration_precision"?: number;
  "video_duration_precision"?: number;
  [key: string]: unknown;
};
  "external_song_info"?: Array<unknown>;
  "extra"?: string;
  "has_commerce_right"?: boolean;
  "id"?: number;
  "id_str"?: string;
  "is_audio_url_with_cookie"?: boolean;
  "is_author_artist"?: boolean;
  "is_commerce_music"?: boolean;
  "is_matched_metadata"?: boolean;
  "is_original"?: boolean;
  "is_original_sound"?: boolean;
  "is_pgc"?: boolean;
  "is_play_music"?: boolean;
  "is_shooting_allow"?: boolean;
  "language"?: string;
  "log_extra"?: string;
  "lyric_short_position"?: unknown;
  "matched_song"?: {
  "author"?: string;
  "chorus_info"?: {
  "duration_ms"?: number;
  "start_ms"?: number;
  [key: string]: unknown;
};
  "cover_medium"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "full_duration"?: number;
  "h5_url"?: string;
  "id"?: string;
  "performers"?: unknown;
  "title"?: string;
  [key: string]: unknown;
};
  "meme_song_info"?: {
  [key: string]: unknown;
};
  "mid"?: string;
  "multi_bit_rate_play_info"?: unknown;
  "music_release_info"?: {
  "group_release_date"?: number;
  "is_new_release_song"?: boolean;
  [key: string]: unknown;
};
  "mute_share"?: boolean;
  "offline_desc"?: string;
  "owner_handle"?: string;
  "owner_nickname"?: string;
  "play_url"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "position"?: unknown;
  "prevent_download"?: boolean;
  "preview_end_time"?: number;
  "preview_start_time"?: number;
  "recommend_status"?: number;
  "search_highlight"?: unknown;
  "shoot_duration"?: number;
  "source_platform"?: number;
  "status"?: number;
  "strong_beat_url"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "style_value"?: Array<number>;
  "tag_list"?: unknown;
  "theme_value"?: Array<number>;
  "title"?: string;
  "tt_to_dsp_song_infos"?: unknown;
  "uncert_artists"?: unknown;
  "user_count"?: number;
  "video_duration"?: number;
  [key: string]: unknown;
};
  "aigc_info"?: {
  "aigc_label_type"?: number;
  "created_by_ai"?: boolean;
  [key: string]: unknown;
};
  "anchors"?: Array<{
  "actions"?: Array<unknown>;
  "anchor_strong"?: unknown;
  "component_key"?: string;
  "description"?: string;
  "extra"?: string;
  "general_type"?: number;
  "icon"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "id"?: string;
  "keyword"?: string;
  "log_extra"?: string;
  "schema"?: string;
  "thumbnail"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "type"?: number;
  [key: string]: unknown;
}>;
  "anchors_extras"?: string;
  "animated_image_info"?: {
  "effect"?: number;
  "type"?: number;
  [key: string]: unknown;
};
  "author"?: {
  "accept_private_policy"?: boolean;
  "account_labels"?: unknown;
  "ad_cover_url"?: unknown;
  "advance_feature_item_order"?: unknown;
  "advanced_feature_info"?: unknown;
  "authority_status"?: number;
  "avatar_168x168"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "avatar_300x300"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "avatar_larger"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "avatar_medium"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "avatar_thumb"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "avatar_uri"?: string;
  "aweme_count"?: number;
  "bold_fields"?: unknown;
  "can_message_follow_status_list"?: Array<number>;
  "can_set_geofencing"?: unknown;
  "cha_list"?: unknown;
  "comment_filter_status"?: number;
  "comment_setting"?: number;
  "commerce_user_level"?: number;
  "cover_url"?: unknown;
  "custom_verify"?: string;
  "cv_level"?: string;
  "download_prompt_ts"?: number;
  "enabled_filter_all_comments"?: boolean;
  "enterprise_verify_reason"?: string;
  "events"?: unknown;
  "fake_data_info"?: {
  [key: string]: unknown;
};
  "fb_expire_time"?: number;
  "follow_status"?: number;
  "follower_count"?: number;
  "follower_status"?: number;
  "followers_detail"?: unknown;
  "following_count"?: number;
  "friends_status"?: number;
  "geofencing"?: unknown;
  "hide_search"?: boolean;
  "homepage_bottom_toast"?: unknown;
  "ins_id"?: string;
  "is_ad_fake"?: boolean;
  "is_block"?: boolean;
  "is_discipline_member"?: boolean;
  "is_mute"?: number;
  "is_mute_lives"?: number;
  "is_mute_non_story_post"?: number;
  "is_mute_story"?: number;
  "is_star"?: boolean;
  "item_list"?: unknown;
  "live_agreement"?: number;
  "live_commerce"?: boolean;
  "live_verify"?: number;
  "mention_status"?: number;
  "mutual_relation_avatars"?: unknown;
  "name_field"?: string;
  "need_points"?: unknown;
  "need_recommend"?: number;
  "nickname"?: string;
  "platform_sync_info"?: unknown;
  "prevent_download"?: boolean;
  "relative_users"?: unknown;
  "reply_with_video_flag"?: number;
  "room_id"?: number;
  "search_highlight"?: unknown;
  "search_user_desc"?: string;
  "search_user_name"?: string;
  "sec_uid"?: string;
  "secret"?: number;
  "shield_comment_notice"?: number;
  "shield_digg_notice"?: number;
  "shield_edit_field_info"?: unknown;
  "shield_follow_notice"?: number;
  "short_id"?: string;
  "show_image_bubble"?: boolean;
  "special_account"?: {
  "special_account_list"?: unknown;
  [key: string]: unknown;
};
  "special_lock"?: number;
  "status"?: number;
  "stitch_setting"?: number;
  "story_status"?: number;
  "total_favorited"?: number;
  "type_label"?: unknown;
  "uid"?: string;
  "unique_id"?: string;
  "user_canceled"?: boolean;
  "user_mode"?: number;
  "user_now_pack_info"?: {
  [key: string]: unknown;
};
  "user_period"?: number;
  "user_profile_guide"?: unknown;
  "user_rate"?: number;
  "user_spark_info"?: {
  [key: string]: unknown;
};
  "user_tags"?: unknown;
  "verification_type"?: number;
  "verify_info"?: string;
  "video_icon"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<unknown>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "white_cover_url"?: unknown;
  "with_commerce_entry"?: boolean;
  "with_shop_entry"?: boolean;
  [key: string]: unknown;
};
  "author_user_id"?: number;
  "aweme_acl"?: {
  "download_general"?: {
  "code"?: number;
  "mute"?: boolean;
  "show_type"?: number;
  "transcode"?: number;
  [key: string]: unknown;
};
  "download_mask_panel"?: {
  "code"?: number;
  "mute"?: boolean;
  "show_type"?: number;
  "transcode"?: number;
  [key: string]: unknown;
};
  "platform_list"?: unknown;
  "press_action_list"?: unknown;
  "share_action_list"?: unknown;
  "share_general"?: {
  "code"?: number;
  "mute"?: boolean;
  "show_type"?: number;
  "transcode"?: number;
  [key: string]: unknown;
};
  "share_list_status"?: number;
  [key: string]: unknown;
};
  "aweme_id"?: string;
  "aweme_type"?: number;
  "banners"?: Array<{
  "key"?: {
  "component_key"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
}>;
  "behind_the_song_music_ids"?: unknown;
  "behind_the_song_video_music_ids"?: unknown;
  "bodydance_score"?: number;
  "branded_content_accounts"?: unknown;
  "cc_template_info"?: {
  "author_name"?: string;
  "clip_count"?: number;
  "desc"?: string;
  "duration_milliseconds"?: number;
  "related_music_id"?: string;
  "template_id"?: string;
  [key: string]: unknown;
};
  "cha_list"?: Array<{
  "author"?: {
  "account_labels"?: unknown;
  "ad_cover_url"?: unknown;
  "advance_feature_item_order"?: unknown;
  "advanced_feature_info"?: unknown;
  "bold_fields"?: unknown;
  "can_message_follow_status_list"?: unknown;
  "can_set_geofencing"?: unknown;
  "cha_list"?: unknown;
  "cover_url"?: unknown;
  "events"?: unknown;
  "followers_detail"?: unknown;
  "geofencing"?: unknown;
  "homepage_bottom_toast"?: unknown;
  "item_list"?: unknown;
  "mutual_relation_avatars"?: unknown;
  "need_points"?: unknown;
  "platform_sync_info"?: unknown;
  "relative_users"?: unknown;
  "search_highlight"?: unknown;
  "shield_edit_field_info"?: unknown;
  "type_label"?: unknown;
  "user_profile_guide"?: unknown;
  "user_tags"?: unknown;
  "white_cover_url"?: unknown;
  [key: string]: unknown;
};
  "banner_list"?: unknown;
  "cha_attrs"?: unknown;
  "cha_name"?: string;
  "cid"?: string;
  "collect_stat"?: number;
  "connect_music"?: Array<unknown>;
  "desc"?: string;
  "extra_attr"?: {
  "is_live"?: boolean;
  [key: string]: unknown;
};
  "hashtag_profile"?: string;
  "is_challenge"?: number;
  "is_commerce"?: boolean;
  "is_pgcshow"?: boolean;
  "schema"?: string;
  "search_highlight"?: unknown;
  "share_info"?: {
  "bool_persist"?: number;
  "now_invitation_card_image_urls"?: unknown;
  "share_desc"?: string;
  "share_desc_info"?: string;
  "share_quote"?: string;
  "share_signature_desc"?: string;
  "share_signature_url"?: string;
  "share_title"?: string;
  "share_title_myself"?: string;
  "share_title_other"?: string;
  "share_url"?: string;
  [key: string]: unknown;
};
  "show_items"?: unknown;
  "sub_type"?: number;
  "type"?: number;
  "use_count"?: number;
  "user_count"?: number;
  "view_count"?: number;
  [key: string]: unknown;
}>;
  "challenge_position"?: unknown;
  "cmt_swt"?: boolean;
  "collect_stat"?: number;
  "comment_config"?: {
  "comment_panel_show_tab_config"?: unknown;
  "emoji_recommend_list"?: unknown;
  "long_press_recommend_list"?: unknown;
  "preload"?: {
  "preds"?: string;
  [key: string]: unknown;
};
  "quick_comment"?: {
  "enabled"?: boolean;
  [key: string]: unknown;
};
  "quick_comment_emoji_recommend_list"?: unknown;
  [key: string]: unknown;
};
  "comment_topbar_info"?: unknown;
  "commerce_config_data"?: unknown;
  "commerce_info"?: {
  "adv_promotable"?: boolean;
  "auction_ad_invited"?: boolean;
  "branded_content_type"?: number;
  "with_comment_filter_words"?: boolean;
  [key: string]: unknown;
};
  "content_desc"?: string;
  "content_desc_extra"?: Array<unknown>;
  "content_model"?: {
  "custom_biz"?: {
  "aweme_trace"?: string;
  [key: string]: unknown;
};
  "standard_biz"?: {
  "e_commerce"?: {
  "ttec_content_tag"?: {
  "recommendation_tag_consumer_str"?: string;
  "recommendation_tag_creator_str"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "tts_voice_info"?: {
  "tts_voice_attr"?: string;
  "tts_voice_reuse_params"?: string;
  [key: string]: unknown;
};
  "vc_filter_info"?: {
  "vc_filter_attr"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "content_original_type"?: number;
  "content_size_type"?: number;
  "content_type"?: string;
  "cover_labels"?: unknown;
  "create_time"?: number;
  "creation_info"?: {
  "creation_used_functions"?: Array<string>;
  [key: string]: unknown;
};
  "desc"?: string;
  "desc_language"?: string;
  "disable_search_trending_bar"?: boolean;
  "distance"?: string;
  "distribute_type"?: number;
  "follow_up_item_id_groups"?: string;
  "follow_up_publish_from_id"?: number;
  "geofencing"?: unknown;
  "geofencing_regions"?: unknown;
  "green_screen_materials"?: unknown;
  "group_id"?: string;
  "group_id_list"?: {
  "GroupdIdList0"?: Array<number>;
  "GroupdIdList1"?: Array<number>;
  [key: string]: unknown;
};
  "has_danmaku"?: boolean;
  "has_promote_entry"?: number;
  "has_vs_entry"?: boolean;
  "have_dashboard"?: boolean;
  "hybrid_label"?: unknown;
  "image_infos"?: unknown;
  "interact_permission"?: {
  "allow_adding_as_post"?: {
  "status"?: number;
  [key: string]: unknown;
};
  "allow_adding_to_story"?: number;
  "allow_create_sticker"?: {
  "status"?: number;
  [key: string]: unknown;
};
  "allow_story_switch_to_post"?: {
  [key: string]: unknown;
};
  "duet"?: number;
  "duet_privacy_setting"?: number;
  "stitch"?: number;
  "stitch_privacy_setting"?: number;
  "upvote"?: number;
  [key: string]: unknown;
};
  "interaction_stickers"?: unknown;
  "is_ads"?: boolean;
  "is_description_translatable"?: boolean;
  "is_hash_tag"?: number;
  "is_nff_or_nr"?: boolean;
  "is_on_this_day"?: number;
  "is_pgcshow"?: boolean;
  "is_preview"?: number;
  "is_relieve"?: boolean;
  "is_text_sticker_translatable"?: boolean;
  "is_title_translatable"?: boolean;
  "is_top"?: number;
  "is_vr"?: boolean;
  "item_comment_settings"?: number;
  "item_duet"?: number;
  "item_react"?: number;
  "item_stitch"?: number;
  "label_top"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "label_top_text"?: unknown;
  "long_video"?: unknown;
  "main_arch_common"?: string;
  "mask_infos"?: Array<unknown>;
  "misc_info"?: string;
  "muf_comment_info_v2"?: unknown;
  "music"?: {
  "album"?: string;
  "allow_offline_music_to_detail_page"?: boolean;
  "artists"?: Array<{
  "avatar"?: {
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  [key: string]: unknown;
};
  "enter_type"?: number;
  "follow_status"?: number;
  "follower_status"?: number;
  "handle"?: string;
  "is_block"?: boolean;
  "is_blocked"?: boolean;
  "is_private_account"?: boolean;
  "is_verified"?: boolean;
  "is_visible"?: boolean;
  "nick_name"?: string;
  "sec_uid"?: string;
  "status"?: number;
  "uid"?: string;
  [key: string]: unknown;
}>;
  "audition_duration"?: number;
  "author"?: string;
  "author_deleted"?: boolean;
  "author_position"?: unknown;
  "avatar_medium"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "avatar_thumb"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "binded_challenge_id"?: number;
  "can_be_stitched"?: boolean;
  "can_not_reuse"?: boolean;
  "collect_stat"?: number;
  "commercial_right_type"?: number;
  "cover_large"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "cover_medium"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "cover_thumb"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "create_time"?: number;
  "dmv_auto_show"?: boolean;
  "duration"?: number;
  "duration_high_precision"?: {
  "audition_duration_precision"?: number;
  "duration_precision"?: number;
  "shoot_duration_precision"?: number;
  "video_duration_precision"?: number;
  [key: string]: unknown;
};
  "external_song_info"?: Array<unknown>;
  "extra"?: string;
  "has_commerce_right"?: boolean;
  "id"?: number;
  "id_str"?: string;
  "is_audio_url_with_cookie"?: boolean;
  "is_author_artist"?: boolean;
  "is_commerce_music"?: boolean;
  "is_matched_metadata"?: boolean;
  "is_original"?: boolean;
  "is_original_sound"?: boolean;
  "is_pgc"?: boolean;
  "is_play_music"?: boolean;
  "is_shooting_allow"?: boolean;
  "language"?: string;
  "log_extra"?: string;
  "lyric_short_position"?: unknown;
  "matched_song"?: {
  "author"?: string;
  "chorus_info"?: {
  "duration_ms"?: number;
  "start_ms"?: number;
  [key: string]: unknown;
};
  "cover_medium"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "full_duration"?: number;
  "h5_url"?: string;
  "id"?: string;
  "performers"?: unknown;
  "title"?: string;
  [key: string]: unknown;
};
  "meme_song_info"?: {
  [key: string]: unknown;
};
  "mid"?: string;
  "multi_bit_rate_play_info"?: unknown;
  "music_release_info"?: {
  "group_release_date"?: number;
  "is_new_release_song"?: boolean;
  [key: string]: unknown;
};
  "mute_share"?: boolean;
  "offline_desc"?: string;
  "owner_handle"?: string;
  "owner_nickname"?: string;
  "play_url"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "position"?: unknown;
  "prevent_download"?: boolean;
  "preview_end_time"?: number;
  "preview_start_time"?: number;
  "recommend_status"?: number;
  "search_highlight"?: unknown;
  "shoot_duration"?: number;
  "source_platform"?: number;
  "status"?: number;
  "strong_beat_url"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "style_value"?: Array<number>;
  "tag_list"?: unknown;
  "theme_value"?: Array<number>;
  "title"?: string;
  "tt_to_dsp_song_infos"?: unknown;
  "uncert_artists"?: unknown;
  "user_count"?: number;
  "video_duration"?: number;
  [key: string]: unknown;
};
  "music_begin_time_in_ms"?: number;
  "music_end_time_in_ms"?: number;
  "music_selected_from"?: string;
  "music_title_style"?: number;
  "music_volume"?: string;
  "need_trim_step"?: boolean;
  "need_vs_entry"?: boolean;
  "nickname_position"?: unknown;
  "no_selected_music"?: boolean;
  "operator_boost_info"?: unknown;
  "origin_comment_ids"?: unknown;
  "origin_volume"?: string;
  "original_client_text"?: {
  "markup_text"?: string;
  "text_extra"?: Array<{
  "hashtag_id"?: string;
  "hashtag_name"?: string;
  "is_commerce"?: boolean;
  "sec_uid"?: string;
  "tag_id"?: string;
  "type"?: number;
  "user_id"?: string;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  "picked_users"?: Array<unknown>;
  "playlist_blocked"?: boolean;
  "poi_data"?: {
  "address_info"?: {
  "address"?: string;
  "city_code"?: string;
  "city_name"?: string;
  "geohash"?: string;
  "l0_geoname_id"?: string;
  "lat"?: string;
  "lng"?: string;
  "region_code"?: string;
  [key: string]: unknown;
};
  "collect_info"?: string;
  "comment_anchor"?: {
  "has_sub_arrow"?: boolean;
  "hide_list"?: unknown;
  "sub_tag_exp_time"?: number;
  "sub_tag_exp_type"?: number;
  "sub_tags"?: Array<{
  "name"?: string;
  "priority"?: number;
  "type"?: number;
  [key: string]: unknown;
}>;
  "suffix"?: string;
  "track_info"?: string;
  [key: string]: unknown;
};
  "icon"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "info_source"?: string;
  "poi_id"?: string;
  "poi_mapkit_collect"?: boolean;
  "poi_name"?: string;
  "poi_review_config"?: {
  [key: string]: unknown;
};
  "poi_type"?: string;
  "thumbnail"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "type_level"?: string;
  "video_anchor"?: {
  "has_sub_arrow"?: boolean;
  "hide_list"?: unknown;
  "sub_tag_exp_time"?: number;
  "sub_tag_exp_type"?: number;
  "sub_tags"?: Array<{
  "name"?: string;
  "priority"?: number;
  "type"?: number;
  [key: string]: unknown;
}>;
  "suffix"?: string;
  "track_info"?: string;
  [key: string]: unknown;
};
  "video_count"?: number;
  [key: string]: unknown;
};
  "poi_re_tag_signal"?: number;
  "position"?: unknown;
  "prevent_download"?: boolean;
  "products_info"?: unknown;
  "promote_capcut_toggle"?: number;
  "promote_icon_text"?: string;
  "promote_toast"?: string;
  "promote_toast_key"?: string;
  "question_list"?: unknown;
  "quick_reply_emojis"?: Array<string>;
  "rate"?: number;
  "reference_tts_voice_ids"?: unknown;
  "reference_voice_filter_ids"?: unknown;
  "region"?: string;
  "risk_infos"?: {
  "content"?: string;
  "risk_sink"?: boolean;
  "type"?: number;
  "vote"?: boolean;
  "warn"?: boolean;
  [key: string]: unknown;
};
  "search_desc"?: string;
  "search_highlight"?: Array<unknown>;
  "share_info"?: {
  "bool_persist"?: number;
  "now_invitation_card_image_urls"?: unknown;
  "share_desc"?: string;
  "share_desc_info"?: string;
  "share_link_desc"?: string;
  "share_quote"?: string;
  "share_signature_desc"?: string;
  "share_signature_url"?: string;
  "share_title"?: string;
  "share_title_myself"?: string;
  "share_title_other"?: string;
  "share_url"?: string;
  "whatsapp_desc"?: string;
  [key: string]: unknown;
};
  "share_url"?: string;
  "shoot_tab_name"?: string;
  "social_interaction_blob"?: {
  "auxiliary_model_content"?: string;
  [key: string]: unknown;
};
  "solaria_profile"?: {
  "profile"?: string;
  [key: string]: unknown;
};
  "sort_label"?: string;
  "standard_component_info"?: {
  "banner_enabled"?: boolean;
  [key: string]: unknown;
};
  "statistics"?: {
  "aweme_id"?: string;
  "collect_count"?: number;
  "comment_count"?: number;
  "digg_count"?: number;
  "download_count"?: number;
  "forward_count"?: number;
  "lose_comment_count"?: number;
  "lose_count"?: number;
  "play_count"?: number;
  "repost_count"?: number;
  "share_count"?: number;
  "whatsapp_share_count"?: number;
  [key: string]: unknown;
};
  "status"?: {
  "allow_comment"?: boolean;
  "allow_share"?: boolean;
  "aweme_id"?: string;
  "download_status"?: number;
  "in_reviewing"?: boolean;
  "is_delete"?: boolean;
  "is_prohibited"?: boolean;
  "private_status"?: number;
  "review_result"?: {
  "review_status"?: number;
  [key: string]: unknown;
};
  "reviewed"?: number;
  "self_see"?: boolean;
  [key: string]: unknown;
};
  "suggest_words"?: {
  "suggest_words"?: Array<{
  "hint_text"?: string;
  "qrec_virtual_enable"?: string;
  "scene"?: string;
  "words"?: Array<{
  "penetrate_info"?: string;
  "word"?: string;
  "word_id"?: string;
  "word_record"?: {
  "words_lang"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
}>;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  "support_danmaku"?: boolean;
  "text_extra"?: Array<{
  "end"?: number;
  "hashtag_id"?: string;
  "hashtag_name"?: string;
  "is_commerce"?: boolean;
  "sec_uid"?: string;
  "start"?: number;
  "type"?: number;
  "user_id"?: string;
  [key: string]: unknown;
}>;
  "text_sticker_major_lang"?: string;
  "title_language"?: string;
  "ttec_suggest_words"?: {
  "ttec_suggest_words"?: unknown;
  [key: string]: unknown;
};
  "tts_voice_ids"?: unknown;
  "ttt_product_recall_type"?: number;
  "uniqid_position"?: unknown;
  "upvote_info"?: {
  "friends_recall_info"?: string;
  "repost_initiate_score"?: number;
  "user_upvoted"?: boolean;
  [key: string]: unknown;
};
  "upvote_preload"?: {
  "need_pull_upvote_info"?: boolean;
  [key: string]: unknown;
};
  "used_full_song"?: boolean;
  "user_digged"?: number;
  "video"?: {
  "CoverTsp"?: number;
  "ai_dynamic_cover"?: {
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  [key: string]: unknown;
};
  "ai_dynamic_cover_bak"?: {
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  [key: string]: unknown;
};
  "animated_cover"?: {
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  [key: string]: unknown;
};
  "big_thumbs"?: Array<{
  "duration"?: number;
  "fext"?: string;
  "img_num"?: number;
  "img_uris"?: Array<string>;
  "img_url"?: string;
  "img_urls"?: Array<string>;
  "img_x_len"?: number;
  "img_x_size"?: number;
  "img_y_len"?: number;
  "img_y_size"?: number;
  "interval"?: number;
  "uri"?: string;
  [key: string]: unknown;
}>;
  "bit_rate"?: Array<{
  "HDR_bit"?: string;
  "HDR_type"?: string;
  "bit_rate"?: number;
  "dub_infos"?: unknown;
  "fps"?: number;
  "gear_name"?: string;
  "is_bytevc1"?: number;
  "play_addr"?: {
  "data_size"?: number;
  "file_cs"?: string;
  "file_hash"?: string;
  "height"?: number;
  "uri"?: string;
  "url_key"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "quality_type"?: number;
  "video_extra"?: string;
  [key: string]: unknown;
}>;
  "bit_rate_audio"?: Array<unknown>;
  "cdn_url_expired"?: number;
  "cla_info"?: {
  "caption_infos"?: Array<{
  "caption_format"?: string;
  "caption_length"?: number;
  "cla_subtitle_id"?: number;
  "complaint_id"?: number;
  "expire"?: number;
  "is_auto_generated"?: boolean;
  "is_original_caption"?: boolean;
  "lang"?: string;
  "language_code"?: string;
  "language_id"?: number;
  "source_tag"?: string;
  "sub_id"?: number;
  "sub_version"?: string;
  "subtitle_type"?: number;
  "translation_type"?: number;
  "translator_id"?: number;
  "url"?: string;
  "url_list"?: Array<string>;
  "variant"?: string;
  [key: string]: unknown;
}>;
  "captions_type"?: number;
  "creator_edited_caption_id"?: number;
  "enable_auto_caption"?: number;
  "has_original_audio"?: number;
  "hide_original_caption"?: boolean;
  "no_caption_reason"?: number;
  "original_language_info"?: {
  "can_translate_realtime"?: boolean;
  "can_translate_realtime_skip_translation_lang_check"?: boolean;
  "first_subtitle_time"?: number;
  "is_burnin_caption"?: boolean;
  "lang"?: string;
  "language_code"?: string;
  "language_id"?: number;
  "original_caption_type"?: number;
  [key: string]: unknown;
};
  "vertical_positions"?: unknown;
  [key: string]: unknown;
};
  "cover"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "download_addr"?: {
  "data_size"?: number;
  "file_cs"?: string;
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "download_no_watermark_addr"?: {
  "data_size"?: number;
  "file_cs"?: string;
  "file_hash"?: string;
  "height"?: number;
  "uri"?: string;
  "url_key"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "duration"?: number;
  "dynamic_cover"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "has_watermark"?: boolean;
  "height"?: number;
  "is_bytevc1"?: number;
  "is_callback"?: boolean;
  "is_long_video"?: number;
  "meta"?: string;
  "need_set_token"?: boolean;
  "origin_cover"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "play_addr"?: {
  "data_size"?: number;
  "file_cs"?: string;
  "file_hash"?: string;
  "height"?: number;
  "uri"?: string;
  "url_key"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "play_addr_bytevc1"?: {
  "data_size"?: number;
  "file_cs"?: string;
  "file_hash"?: string;
  "height"?: number;
  "uri"?: string;
  "url_key"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "play_addr_h264"?: {
  "data_size"?: number;
  "file_cs"?: string;
  "file_hash"?: string;
  "height"?: number;
  "uri"?: string;
  "url_key"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "ratio"?: string;
  "source_HDR_type"?: number;
  "tags"?: unknown;
  "video_model"?: string;
  "width"?: number;
  [key: string]: unknown;
};
  "video_control"?: {
  "allow_download"?: boolean;
  "allow_duet"?: boolean;
  "allow_dynamic_wallpaper"?: boolean;
  "allow_music"?: boolean;
  "allow_react"?: boolean;
  "allow_stitch"?: boolean;
  "draft_progress_bar"?: number;
  "prevent_download_type"?: number;
  "share_type"?: number;
  "show_progress_bar"?: number;
  "timer_status"?: number;
  [key: string]: unknown;
};
  "video_labels"?: Array<unknown>;
  "video_text"?: Array<unknown>;
  "visual_search_info"?: {
  [key: string]: unknown;
};
  "voice_filter_ids"?: unknown;
  "with_promotional_music"?: boolean;
  "without_watermark"?: boolean;
  "is_ad"?: boolean;
  "is_eligible_for_commission"?: boolean;
  "is_paid_partnership"?: boolean;
  "create_time_utc"?: string;
  "url"?: string;
  "shop_product_url"?: string;
  [key: string]: unknown;
};
  "search_aweme_info"?: {
  "has_creation_intention"?: boolean;
  [key: string]: unknown;
};
  [key: string]: unknown;
}>;
  [key: string]: unknown;
}) | ({
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "search_item_list"?: Array<{
  "aweme_id"?: string;
  "desc"?: string;
  "desc_language"?: string;
  "region"?: string;
  "statistics"?: {
  "aweme_id"?: string;
  "collect_count"?: number;
  "comment_count"?: number;
  "digg_count"?: number;
  "download_count"?: number;
  "forward_count"?: number;
  "lose_comment_count"?: number;
  "lose_count"?: number;
  "play_count"?: number;
  "repost_count"?: number;
  "share_count"?: number;
  "whatsapp_share_count"?: number;
  [key: string]: unknown;
};
  "video"?: {
  "CoverTsp"?: number;
  "ai_dynamic_cover"?: {
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  [key: string]: unknown;
};
  "ai_dynamic_cover_bak"?: {
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  [key: string]: unknown;
};
  "animated_cover"?: {
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  [key: string]: unknown;
};
  "big_thumbs"?: Array<unknown>;
  "bit_rate"?: Array<{
  "HDR_bit"?: string;
  "HDR_type"?: string;
  "bit_rate"?: number;
  "dub_infos"?: unknown;
  "fid_profile_labels"?: string;
  "fps"?: number;
  "gear_name"?: string;
  "is_bytevc1"?: number;
  "play_addr"?: {
  "data_size"?: number;
  "file_cs"?: string;
  "file_hash"?: string;
  "height"?: number;
  "uri"?: string;
  "url_key"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "quality_type"?: number;
  [key: string]: unknown;
}>;
  "bit_rate_audio"?: Array<unknown>;
  "cdn_url_expired"?: number;
  "cla_info"?: {
  "caption_infos"?: Array<{
  "caption_format"?: string;
  "caption_length"?: number;
  "cla_subtitle_id"?: number;
  "complaint_id"?: number;
  "expire"?: number;
  "is_auto_generated"?: boolean;
  "is_original_caption"?: boolean;
  "lang"?: string;
  "language_code"?: string;
  "language_id"?: number;
  "source_tag"?: string;
  "sub_id"?: number;
  "sub_version"?: string;
  "subtitle_type"?: number;
  "translation_type"?: number;
  "translator_id"?: number;
  "url"?: string;
  "url_list"?: Array<string>;
  "variant"?: string;
  [key: string]: unknown;
}>;
  "captions_type"?: number;
  "creator_edited_caption_id"?: number;
  "enable_auto_caption"?: number;
  "has_original_audio"?: number;
  "hide_original_caption"?: boolean;
  "no_caption_reason"?: number;
  "original_language_info"?: {
  "can_translate_realtime"?: boolean;
  "can_translate_realtime_skip_translation_lang_check"?: boolean;
  "first_subtitle_time"?: number;
  "is_burnin_caption"?: boolean;
  "lang"?: string;
  "language_code"?: string;
  "language_id"?: number;
  "original_caption_type"?: number;
  [key: string]: unknown;
};
  "vertical_positions"?: unknown;
  [key: string]: unknown;
};
  "cover"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "did_profile_labels"?: string;
  "download_addr"?: {
  "data_size"?: number;
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "download_no_watermark_addr"?: {
  "data_size"?: number;
  "file_cs"?: string;
  "file_hash"?: string;
  "height"?: number;
  "uri"?: string;
  "url_key"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "duration"?: number;
  "dynamic_cover"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "has_watermark"?: boolean;
  "height"?: number;
  "is_bytevc1"?: number;
  "is_callback"?: boolean;
  "need_set_token"?: boolean;
  "origin_cover"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "play_addr"?: {
  "data_size"?: number;
  "file_cs"?: string;
  "file_hash"?: string;
  "height"?: number;
  "uri"?: string;
  "url_key"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "ratio"?: string;
  "source_HDR_type"?: number;
  "tags"?: unknown;
  "vid_profile_labels"?: string;
  "width"?: number;
  [key: string]: unknown;
};
  "author"?: {
  "accept_private_policy"?: boolean;
  "account_labels"?: unknown;
  "ad_cover_url"?: unknown;
  "advance_feature_item_order"?: unknown;
  "advanced_feature_info"?: unknown;
  "authority_status"?: number;
  "avatar_168x168"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "avatar_300x300"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "avatar_larger"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "avatar_medium"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "avatar_thumb"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "avatar_uri"?: string;
  "aweme_count"?: number;
  "bold_fields"?: unknown;
  "can_message_follow_status_list"?: unknown;
  "can_set_geofencing"?: unknown;
  "cha_list"?: unknown;
  "comment_filter_status"?: number;
  "comment_setting"?: number;
  "commerce_user_level"?: number;
  "cover_url"?: unknown;
  "custom_verify"?: string;
  "cv_level"?: string;
  "download_prompt_ts"?: number;
  "enabled_filter_all_comments"?: boolean;
  "enterprise_verify_reason"?: string;
  "events"?: unknown;
  "fake_data_info"?: {
  [key: string]: unknown;
};
  "fb_expire_time"?: number;
  "follow_status"?: number;
  "follower_count"?: number;
  "follower_status"?: number;
  "followers_detail"?: unknown;
  "following_count"?: number;
  "friends_status"?: number;
  "geofencing"?: unknown;
  "hide_search"?: boolean;
  "homepage_bottom_toast"?: unknown;
  "ins_id"?: string;
  "is_ad_fake"?: boolean;
  "is_block"?: boolean;
  "is_discipline_member"?: boolean;
  "is_mute"?: number;
  "is_mute_lives"?: number;
  "is_mute_non_story_post"?: number;
  "is_mute_story"?: number;
  "is_star"?: boolean;
  "item_list"?: unknown;
  "live_agreement"?: number;
  "live_commerce"?: boolean;
  "live_verify"?: number;
  "mention_status"?: number;
  "mutual_relation_avatars"?: unknown;
  "name_field"?: string;
  "need_points"?: unknown;
  "need_recommend"?: number;
  "nickname"?: string;
  "platform_sync_info"?: unknown;
  "prevent_download"?: boolean;
  "relative_users"?: unknown;
  "reply_with_video_flag"?: number;
  "room_id"?: number;
  "search_highlight"?: unknown;
  "search_user_desc"?: string;
  "search_user_name"?: string;
  "sec_uid"?: string;
  "secret"?: number;
  "shield_comment_notice"?: number;
  "shield_digg_notice"?: number;
  "shield_edit_field_info"?: unknown;
  "shield_follow_notice"?: number;
  "short_id"?: string;
  "show_image_bubble"?: boolean;
  "special_account"?: {
  "special_account_list"?: unknown;
  [key: string]: unknown;
};
  "special_lock"?: number;
  "status"?: number;
  "stitch_setting"?: number;
  "total_favorited"?: number;
  "type_label"?: unknown;
  "uid"?: string;
  "unique_id"?: string;
  "user_canceled"?: boolean;
  "user_mode"?: number;
  "user_period"?: number;
  "user_profile_guide"?: unknown;
  "user_rate"?: number;
  "user_spark_info"?: {
  [key: string]: unknown;
};
  "user_tags"?: unknown;
  "verification_type"?: number;
  "verify_info"?: string;
  "video_icon"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<unknown>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "white_cover_url"?: unknown;
  "with_commerce_entry"?: boolean;
  "with_shop_entry"?: boolean;
  [key: string]: unknown;
};
  "create_time"?: number;
  "is_ad"?: boolean;
  "is_eligible_for_commission"?: boolean;
  "create_time_utc"?: string;
  "url"?: string;
  [key: string]: unknown;
}>;
  "cursor"?: number;
  [key: string]: unknown;
});

export type GetV1TiktokSearchTopParams = {
  "query": string;
  "publish_time"?: "yesterday" | "this-week" | "this-month" | "last-3-months" | "last-6-months" | "all-time";
  "sort_by"?: "relevance" | "most-liked" | "date-posted";
  "region"?: string;
  "cursor"?: number;
};

export type GetV1TiktokSearchTopResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "items"?: Array<({
  "id"?: string;
  "desc"?: string;
  "content_type"?: string;
  "create_time"?: string;
  "desc_language"?: string;
  "region"?: string;
  "is_top"?: number;
  "statistics"?: {
  "aweme_id"?: string;
  "collect_count"?: number;
  "comment_count"?: number;
  "digg_count"?: number;
  "download_count"?: number;
  "forward_count"?: number;
  "lose_comment_count"?: number;
  "lose_count"?: number;
  "play_count"?: number;
  "repost_count"?: number;
  "share_count"?: number;
  "whatsapp_share_count"?: number;
  [key: string]: unknown;
};
  "video"?: {
  "ai_dynamic_cover"?: {
  "data_size"?: number;
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "ai_dynamic_cover_bak"?: {
  "data_size"?: number;
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "big_thumbs"?: Array<unknown>;
  "bit_rate"?: Array<unknown>;
  "bit_rate_audio"?: Array<unknown>;
  "cdn_url_expired"?: number;
  "cla_info"?: {
  "caption_infos"?: unknown;
  "captions_type"?: number;
  "creator_edited_caption_id"?: number;
  "enable_auto_caption"?: number;
  "has_original_audio"?: number;
  "hide_original_caption"?: boolean;
  "is_author_dubbing_qualified"?: boolean;
  "no_caption_reason"?: number;
  "no_caption_reason_v2"?: number;
  "vertical_positions"?: unknown;
  [key: string]: unknown;
};
  "cover"?: {
  "data_size"?: number;
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "download_addr"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<unknown>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "duration"?: number;
  "dynamic_cover"?: {
  "data_size"?: number;
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "has_watermark"?: boolean;
  "height"?: number;
  "is_bytevc1"?: number;
  "is_callback"?: boolean;
  "meta"?: string;
  "need_set_token"?: boolean;
  "origin_cover"?: {
  "data_size"?: number;
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "play_addr"?: {
  "height"?: number;
  "uri"?: string;
  "url_key"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "ratio"?: string;
  "tags"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "author"?: {
  "accept_private_policy"?: boolean;
  "account_labels"?: unknown;
  "ad_cover_url"?: unknown;
  "advance_feature_item_order"?: unknown;
  "advanced_feature_info"?: unknown;
  "authority_status"?: number;
  "avatar_168x168"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "avatar_300x300"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "avatar_larger"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "avatar_medium"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "avatar_thumb"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "avatar_uri"?: string;
  "aweme_count"?: number;
  "bold_fields"?: unknown;
  "can_message_follow_status_list"?: Array<number>;
  "can_set_geofencing"?: unknown;
  "cha_list"?: unknown;
  "comment_filter_status"?: number;
  "comment_setting"?: number;
  "commerce_user_level"?: number;
  "cover_url"?: unknown;
  "custom_verify"?: string;
  "cv_level"?: string;
  "download_prompt_ts"?: number;
  "enabled_filter_all_comments"?: boolean;
  "enterprise_verify_reason"?: string;
  "events"?: unknown;
  "fake_data_info"?: {
  [key: string]: unknown;
};
  "fb_expire_time"?: number;
  "follow_status"?: number;
  "follower_count"?: number;
  "follower_status"?: number;
  "followers_detail"?: unknown;
  "following_count"?: number;
  "friends_status"?: number;
  "geofencing"?: unknown;
  "hide_search"?: boolean;
  "homepage_bottom_toast"?: unknown;
  "ins_id"?: string;
  "is_ad_fake"?: boolean;
  "is_block"?: boolean;
  "is_discipline_member"?: boolean;
  "is_mute"?: number;
  "is_mute_lives"?: number;
  "is_mute_non_story_post"?: number;
  "is_mute_story"?: number;
  "is_star"?: boolean;
  "item_list"?: unknown;
  "live_agreement"?: number;
  "live_commerce"?: boolean;
  "live_verify"?: number;
  "mention_status"?: number;
  "mutual_relation_avatars"?: unknown;
  "name_field"?: string;
  "need_points"?: unknown;
  "need_recommend"?: number;
  "nickname"?: string;
  "platform_sync_info"?: unknown;
  "prevent_download"?: boolean;
  "relative_users"?: unknown;
  "reply_with_video_flag"?: number;
  "room_id"?: number;
  "search_highlight"?: unknown;
  "search_user_desc"?: string;
  "search_user_name"?: string;
  "sec_uid"?: string;
  "secret"?: number;
  "shield_comment_notice"?: number;
  "shield_digg_notice"?: number;
  "shield_edit_field_info"?: unknown;
  "shield_follow_notice"?: number;
  "short_id"?: string;
  "show_image_bubble"?: boolean;
  "special_account"?: {
  "special_account_list"?: unknown;
  [key: string]: unknown;
};
  "special_lock"?: number;
  "status"?: number;
  "stitch_setting"?: number;
  "story_status"?: number;
  "total_favorited"?: number;
  "type_label"?: unknown;
  "uid"?: string;
  "unique_id"?: string;
  "user_canceled"?: boolean;
  "user_mode"?: number;
  "user_now_pack_info"?: {
  [key: string]: unknown;
};
  "user_period"?: number;
  "user_profile_guide"?: unknown;
  "user_rate"?: number;
  "user_spark_info"?: {
  [key: string]: unknown;
};
  "user_tags"?: unknown;
  "verification_type"?: number;
  "verify_info"?: string;
  "video_icon"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<unknown>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "white_cover_url"?: unknown;
  "with_commerce_entry"?: boolean;
  "with_shop_entry"?: boolean;
  [key: string]: unknown;
};
  "images"?: Array<string>;
  "music"?: {
  "author"?: string;
  "duration"?: number;
  "id"?: number;
  "title"?: string;
  "play_url"?: string;
  "matched_song"?: {
  "author"?: string;
  "id"?: string;
  "title"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "is_eligible_for_commission"?: boolean;
  "is_paid_partnership"?: boolean;
  "is_ad"?: boolean;
  "url"?: string;
  "shop_product_url"?: unknown;
  [key: string]: unknown;
}) | ({
  "id"?: string;
  "desc"?: string;
  "content_type"?: string;
  "create_time"?: string;
  "desc_language"?: string;
  "region"?: string;
  "is_top"?: number;
  "statistics"?: {
  "aweme_id"?: string;
  "collect_count"?: number;
  "comment_count"?: number;
  "digg_count"?: number;
  "download_count"?: number;
  "forward_count"?: number;
  "lose_comment_count"?: number;
  "lose_count"?: number;
  "play_count"?: number;
  "repost_count"?: number;
  "share_count"?: number;
  "whatsapp_share_count"?: number;
  [key: string]: unknown;
};
  "video"?: {
  "CoverTsp"?: number;
  "ai_dynamic_cover"?: {
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  [key: string]: unknown;
};
  "ai_dynamic_cover_bak"?: {
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  [key: string]: unknown;
};
  "animated_cover"?: {
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  [key: string]: unknown;
};
  "big_thumbs"?: Array<{
  "duration"?: number;
  "fext"?: string;
  "img_num"?: number;
  "img_uris"?: Array<string>;
  "img_url"?: string;
  "img_urls"?: Array<string>;
  "img_x_len"?: number;
  "img_x_size"?: number;
  "img_y_len"?: number;
  "img_y_size"?: number;
  "interval"?: number;
  "uri"?: string;
  [key: string]: unknown;
}>;
  "bit_rate"?: Array<{
  "HDR_bit"?: string;
  "HDR_type"?: string;
  "bit_rate"?: number;
  "dub_infos"?: unknown;
  "fid_profile_labels"?: string;
  "fps"?: number;
  "gear_name"?: string;
  "is_bytevc1"?: number;
  "play_addr"?: {
  "data_size"?: number;
  "file_cs"?: string;
  "file_hash"?: string;
  "height"?: number;
  "uri"?: string;
  "url_key"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "quality_type"?: number;
  "video_extra"?: string;
  [key: string]: unknown;
}>;
  "bit_rate_audio"?: Array<unknown>;
  "cdn_url_expired"?: number;
  "cla_info"?: {
  "caption_infos"?: unknown;
  "captions_type"?: number;
  "creator_edited_caption_id"?: number;
  "enable_auto_caption"?: number;
  "has_original_audio"?: number;
  "hide_original_caption"?: boolean;
  "is_author_dubbing_qualified"?: boolean;
  "no_caption_reason"?: number;
  "no_caption_reason_v2"?: number;
  "vertical_positions"?: unknown;
  [key: string]: unknown;
};
  "cover"?: {
  "data_size"?: number;
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "cover_is_custom"?: boolean;
  "did_profile_labels"?: string;
  "download_addr"?: {
  "data_size"?: number;
  "file_cs"?: string;
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "download_no_watermark_addr"?: {
  "data_size"?: number;
  "file_cs"?: string;
  "file_hash"?: string;
  "height"?: number;
  "uri"?: string;
  "url_key"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "duration"?: number;
  "dynamic_cover"?: {
  "data_size"?: number;
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "has_watermark"?: boolean;
  "height"?: number;
  "is_bytevc1"?: number;
  "is_callback"?: boolean;
  "is_long_video"?: number;
  "meta"?: string;
  "need_set_token"?: boolean;
  "origin_cover"?: {
  "data_size"?: number;
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "play_addr"?: {
  "data_size"?: number;
  "file_cs"?: string;
  "file_hash"?: string;
  "height"?: number;
  "uri"?: string;
  "url_key"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "play_addr_bytevc1"?: {
  "data_size"?: number;
  "file_cs"?: string;
  "file_hash"?: string;
  "height"?: number;
  "uri"?: string;
  "url_key"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "play_addr_h264"?: {
  "data_size"?: number;
  "file_cs"?: string;
  "file_hash"?: string;
  "height"?: number;
  "uri"?: string;
  "url_key"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "ratio"?: string;
  "source_HDR_type"?: number;
  "tags"?: unknown;
  "vid_profile_labels"?: string;
  "video_model"?: string;
  "width"?: number;
  [key: string]: unknown;
};
  "author"?: {
  "accept_private_policy"?: boolean;
  "account_labels"?: unknown;
  "ad_cover_url"?: unknown;
  "advance_feature_item_order"?: unknown;
  "advanced_feature_info"?: unknown;
  "authority_status"?: number;
  "avatar_168x168"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "avatar_300x300"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "avatar_larger"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "avatar_medium"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "avatar_thumb"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "avatar_uri"?: string;
  "aweme_count"?: number;
  "bold_fields"?: unknown;
  "can_message_follow_status_list"?: Array<number>;
  "can_set_geofencing"?: unknown;
  "cha_list"?: unknown;
  "comment_filter_status"?: number;
  "comment_setting"?: number;
  "commerce_user_level"?: number;
  "cover_url"?: unknown;
  "custom_verify"?: string;
  "cv_level"?: string;
  "download_prompt_ts"?: number;
  "enabled_filter_all_comments"?: boolean;
  "enterprise_verify_reason"?: string;
  "events"?: unknown;
  "fake_data_info"?: {
  [key: string]: unknown;
};
  "fb_expire_time"?: number;
  "follow_status"?: number;
  "follower_count"?: number;
  "follower_status"?: number;
  "followers_detail"?: unknown;
  "following_count"?: number;
  "friends_status"?: number;
  "geofencing"?: unknown;
  "hide_search"?: boolean;
  "homepage_bottom_toast"?: unknown;
  "ins_id"?: string;
  "is_ad_fake"?: boolean;
  "is_block"?: boolean;
  "is_discipline_member"?: boolean;
  "is_mute"?: number;
  "is_mute_lives"?: number;
  "is_mute_non_story_post"?: number;
  "is_mute_story"?: number;
  "is_star"?: boolean;
  "item_list"?: unknown;
  "live_agreement"?: number;
  "live_commerce"?: boolean;
  "live_verify"?: number;
  "mention_status"?: number;
  "mutual_relation_avatars"?: unknown;
  "name_field"?: string;
  "need_points"?: unknown;
  "need_recommend"?: number;
  "nickname"?: string;
  "platform_sync_info"?: unknown;
  "prevent_download"?: boolean;
  "relative_users"?: unknown;
  "reply_with_video_flag"?: number;
  "room_id"?: number;
  "search_highlight"?: unknown;
  "search_user_desc"?: string;
  "search_user_name"?: string;
  "sec_uid"?: string;
  "secret"?: number;
  "shield_comment_notice"?: number;
  "shield_digg_notice"?: number;
  "shield_edit_field_info"?: unknown;
  "shield_follow_notice"?: number;
  "short_id"?: string;
  "show_image_bubble"?: boolean;
  "special_account"?: {
  "special_account_list"?: unknown;
  [key: string]: unknown;
};
  "special_lock"?: number;
  "status"?: number;
  "stitch_setting"?: number;
  "story_status"?: number;
  "total_favorited"?: number;
  "type_label"?: unknown;
  "uid"?: string;
  "unique_id"?: string;
  "user_canceled"?: boolean;
  "user_mode"?: number;
  "user_now_pack_info"?: {
  [key: string]: unknown;
};
  "user_period"?: number;
  "user_profile_guide"?: unknown;
  "user_rate"?: number;
  "user_spark_info"?: {
  [key: string]: unknown;
};
  "user_tags"?: unknown;
  "verification_type"?: number;
  "verify_info"?: string;
  "video_icon"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<unknown>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "white_cover_url"?: unknown;
  "with_commerce_entry"?: boolean;
  "with_shop_entry"?: boolean;
  [key: string]: unknown;
};
  "music"?: {
  "author"?: string;
  "duration"?: number;
  "id"?: number;
  "title"?: string;
  "play_url"?: string;
  "matched_song"?: {
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "is_eligible_for_commission"?: boolean;
  "is_paid_partnership"?: boolean;
  "is_ad"?: boolean;
  "url"?: string;
  "shop_product_url"?: unknown;
  [key: string]: unknown;
})>;
  "cursor"?: number;
  [key: string]: unknown;
};

export type GetV1TiktokCreatorsPopularParams = {
  "page"?: number;
  "sortBy"?: "engagement" | "follower" | "avg_views";
  "followerCount"?: "10K-100K" | "100K-1M" | "1M-10M" | "10M+";
  "creatorCountry"?: "AU" | "BR" | "CA" | "EG" | "FR" | "DE" | "ID" | "IL" | "IT" | "JP" | "MY" | "PH" | "RU" | "SA" | "SG" | "KR" | "ES" | "TW" | "TH" | "TR" | "AE" | "GB" | "US" | "VN";
  "audienceCountry"?: "AU" | "BR" | "CA" | "EG" | "FR" | "DE" | "ID" | "IL" | "IT" | "JP" | "MY" | "PH" | "RU" | "SA" | "SG" | "KR" | "ES" | "TW" | "TH" | "TR" | "AE" | "GB" | "US" | "VN";
};

export type GetV1TiktokCreatorsPopularResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "creators"?: Array<{
  "tcm_id"?: string;
  "user_id"?: string;
  "nick_name"?: string;
  "avatar_url"?: string;
  "country_code"?: string;
  "follower_cnt"?: number;
  "liked_cnt"?: number;
  "tt_link"?: string;
  "tcm_link"?: string;
  "items"?: Array<{
  "item_id"?: string;
  "cover_url"?: string;
  "tt_link"?: string;
  "vv"?: number;
  "liked_cnt"?: number;
  "create_time"?: number;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
}>;
  "pagination"?: {
  "page"?: number;
  "size"?: number;
  "total"?: number;
  "has_more"?: boolean;
  [key: string]: unknown;
};
  [key: string]: unknown;
};

export type GetV1TiktokSongParams = {
  "clipId": string;
};

export type GetV1TiktokSongResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "music_info"?: {
  "album"?: string;
  "allow_offline_music_to_detail_page"?: boolean;
  "artists"?: Array<{
  "avatar"?: {
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  [key: string]: unknown;
};
  "enter_type"?: number;
  "follow_status"?: number;
  "follower_status"?: number;
  "handle"?: string;
  "is_block"?: boolean;
  "is_blocked"?: boolean;
  "is_private_account"?: boolean;
  "is_verified"?: boolean;
  "is_visible"?: boolean;
  "nick_name"?: string;
  "sec_uid"?: string;
  "status"?: number;
  "uid"?: string;
  [key: string]: unknown;
}>;
  "audition_duration"?: number;
  "author"?: string;
  "author_deleted"?: boolean;
  "author_position"?: unknown;
  "avatar_medium"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "avatar_thumb"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "binded_challenge_id"?: number;
  "can_be_stitched"?: boolean;
  "can_not_reuse"?: boolean;
  "collect_stat"?: number;
  "commercial_right_type"?: number;
  "cover_large"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "cover_medium"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "cover_thumb"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "create_time"?: number;
  "dmv_auto_show"?: boolean;
  "duration"?: number;
  "duration_high_precision"?: {
  "audition_duration_precision"?: number;
  "duration_precision"?: number;
  "shoot_duration_precision"?: number;
  "video_duration_precision"?: number;
  [key: string]: unknown;
};
  "external_song_info"?: Array<unknown>;
  "extra"?: string;
  "full_song"?: {
  "full_song_duration"?: number;
  "full_song_duration_precision"?: number;
  "full_song_id"?: string;
  "full_song_play_url"?: {
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  [key: string]: unknown;
};
  "full_song_shoot_duration"?: number;
  "full_song_shoot_duration_precision"?: number;
  [key: string]: unknown;
};
  "has_commerce_right"?: boolean;
  "id"?: number;
  "id_str"?: string;
  "is_audio_url_with_cookie"?: boolean;
  "is_author_artist"?: boolean;
  "is_commerce_music"?: boolean;
  "is_matched_metadata"?: boolean;
  "is_original"?: boolean;
  "is_original_sound"?: boolean;
  "is_pgc"?: boolean;
  "is_shooting_allow"?: boolean;
  "log_extra"?: string;
  "lyric_short_position"?: unknown;
  "matched_song"?: {
  "author"?: string;
  "chorus_info"?: {
  "duration_ms"?: number;
  "start_ms"?: number;
  [key: string]: unknown;
};
  "cover_medium"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "full_duration"?: number;
  "h5_url"?: string;
  "id"?: string;
  "performers"?: unknown;
  "title"?: string;
  [key: string]: unknown;
};
  "meme_song_info"?: {
  [key: string]: unknown;
};
  "mid"?: string;
  "music_release_info"?: {
  "group_release_date"?: number;
  "is_new_release_song"?: boolean;
  [key: string]: unknown;
};
  "mute_share"?: boolean;
  "offline_desc"?: string;
  "owner_handle"?: string;
  "owner_nickname"?: string;
  "play_url"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "position"?: unknown;
  "prevent_download"?: boolean;
  "preview_end_time"?: number;
  "preview_start_time"?: number;
  "recommend_status"?: number;
  "share_info"?: {
  "bool_persist"?: number;
  "now_invitation_card_image_urls"?: unknown;
  "share_desc"?: string;
  "share_desc_info"?: string;
  "share_quote"?: string;
  "share_signature_desc"?: string;
  "share_signature_url"?: string;
  "share_title"?: string;
  "share_title_myself"?: string;
  "share_title_other"?: string;
  "share_url"?: string;
  [key: string]: unknown;
};
  "shoot_duration"?: number;
  "source_platform"?: number;
  "status"?: number;
  "strong_beat_url"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "suggest_words"?: {
  "suggest_words"?: Array<{
  "scene"?: string;
  "words"?: Array<{
  "word"?: string;
  "word_id"?: string;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  "tag_list"?: unknown;
  "title"?: string;
  "tt_to_dsp_song_infos"?: unknown;
  "uncert_artists"?: unknown;
  "user_count"?: number;
  "vid_volume_info"?: string;
  "video_duration"?: number;
  [key: string]: unknown;
};
  "rec_list"?: Array<unknown>;
  "similar_music"?: Array<unknown>;
  "similar_music_ids"?: unknown;
  "status_code"?: number;
  "status_msg"?: string;
  [key: string]: unknown;
};

export type GetV1TiktokSongVideosParams = {
  "clipId"?: string;
  "cursor"?: number;
};

export type GetV1TiktokSongVideosResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "aweme_list"?: Array<{
  "added_sound_music_info"?: {
  "album"?: string;
  "allow_offline_music_to_detail_page"?: boolean;
  "artists"?: Array<unknown>;
  "audition_duration"?: number;
  "author"?: string;
  "author_deleted"?: boolean;
  "author_position"?: unknown;
  "binded_challenge_id"?: number;
  "can_be_stitched"?: boolean;
  "can_not_reuse"?: boolean;
  "collect_stat"?: number;
  "commercial_right_type"?: number;
  "cover_large"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "cover_medium"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "cover_thumb"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "create_time"?: number;
  "dmv_auto_show"?: boolean;
  "duration"?: number;
  "duration_high_precision"?: {
  "audition_duration_precision"?: number;
  "duration_precision"?: number;
  "shoot_duration_precision"?: number;
  "video_duration_precision"?: number;
  [key: string]: unknown;
};
  "external_song_info"?: Array<unknown>;
  "extra"?: string;
  "has_commerce_right"?: boolean;
  "id"?: number;
  "id_str"?: string;
  "is_audio_url_with_cookie"?: boolean;
  "is_author_artist"?: boolean;
  "is_commerce_music"?: boolean;
  "is_matched_metadata"?: boolean;
  "is_original"?: boolean;
  "is_original_sound"?: boolean;
  "is_pgc"?: boolean;
  "is_play_music"?: boolean;
  "is_shooting_allow"?: boolean;
  "language"?: string;
  "log_extra"?: string;
  "lyric_short_position"?: unknown;
  "matched_song"?: {
  "author"?: string;
  "chorus_info"?: {
  "duration_ms"?: number;
  "start_ms"?: number;
  [key: string]: unknown;
};
  "cover_medium"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "full_duration"?: number;
  "h5_url"?: string;
  "id"?: string;
  "performers"?: unknown;
  "title"?: string;
  [key: string]: unknown;
};
  "meme_song_info"?: {
  [key: string]: unknown;
};
  "mid"?: string;
  "multi_bit_rate_play_info"?: unknown;
  "music_release_info"?: {
  "group_release_date"?: number;
  "is_new_release_song"?: boolean;
  [key: string]: unknown;
};
  "mute_share"?: boolean;
  "offline_desc"?: string;
  "owner_handle"?: string;
  "owner_nickname"?: string;
  "play_url"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "position"?: unknown;
  "prevent_download"?: boolean;
  "preview_end_time"?: number;
  "preview_start_time"?: number;
  "recommend_status"?: number;
  "search_highlight"?: unknown;
  "shoot_duration"?: number;
  "source_platform"?: number;
  "status"?: number;
  "strong_beat_url"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "style_value"?: Array<number>;
  "tag_list"?: unknown;
  "theme_value"?: Array<number>;
  "title"?: string;
  "tt_to_dsp_song_infos"?: unknown;
  "uncert_artists"?: unknown;
  "user_count"?: number;
  "video_duration"?: number;
  [key: string]: unknown;
};
  "aigc_info"?: {
  "aigc_label_type"?: number;
  "created_by_ai"?: boolean;
  [key: string]: unknown;
};
  "allow_gift"?: boolean;
  "anchors"?: Array<{
  "actions"?: Array<unknown>;
  "anchor_strong"?: unknown;
  "caption"?: string;
  "component_key"?: string;
  "description"?: string;
  "general_type"?: number;
  "icon"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "id"?: string;
  "keyword"?: string;
  "log_extra"?: string;
  "schema"?: string;
  "thumbnail"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "type"?: number;
  [key: string]: unknown;
}>;
  "anchors_extras"?: string;
  "animated_image_info"?: {
  "effect"?: number;
  "type"?: number;
  [key: string]: unknown;
};
  "author"?: {
  "ad_cover_url"?: unknown;
  "authority_status"?: number;
  "avatar_168x168"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "avatar_300x300"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "avatar_larger"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "avatar_medium"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "avatar_thumb"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "cha_list"?: unknown;
  "comment_filter_status"?: number;
  "comment_setting"?: number;
  "commerce_user_level"?: number;
  "cover_url"?: Array<unknown>;
  "custom_verify"?: string;
  "download_setting"?: number;
  "duet_setting"?: number;
  "enabled_filter_all_comments"?: boolean;
  "enterprise_verify_reason"?: string;
  "follow_status"?: number;
  "follower_status"?: number;
  "followers_detail"?: unknown;
  "friends_status"?: number;
  "is_ad_fake"?: boolean;
  "is_block"?: boolean;
  "is_discipline_member"?: boolean;
  "is_star"?: boolean;
  "language"?: string;
  "nickname"?: string;
  "prevent_download"?: boolean;
  "region"?: string;
  "relative_users"?: unknown;
  "room_id"?: number;
  "sec_uid"?: string;
  "secret"?: number;
  "share_info"?: {
  "now_invitation_card_image_urls"?: unknown;
  "share_desc"?: string;
  "share_desc_info"?: string;
  "share_qrcode_url"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<unknown>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "share_title"?: string;
  "share_title_myself"?: string;
  "share_title_other"?: string;
  "share_url"?: string;
  [key: string]: unknown;
};
  "short_id"?: string;
  "signature"?: string;
  "stitch_setting"?: number;
  "uid"?: string;
  "unique_id"?: string;
  "user_now_pack_info"?: {
  [key: string]: unknown;
};
  "verification_type"?: number;
  "verify_info"?: string;
  "video_icon"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<unknown>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "with_commerce_entry"?: boolean;
  [key: string]: unknown;
};
  "author_user_id"?: number;
  "aweme_acl"?: {
  "download_general"?: {
  "code"?: number;
  "extra"?: string;
  "mute"?: boolean;
  "show_type"?: number;
  "transcode"?: number;
  [key: string]: unknown;
};
  "download_mask_panel"?: {
  "code"?: number;
  "extra"?: string;
  "mute"?: boolean;
  "show_type"?: number;
  "transcode"?: number;
  [key: string]: unknown;
};
  "platform_list"?: unknown;
  "press_action_list"?: unknown;
  "share_action_list"?: unknown;
  "share_general"?: {
  "code"?: number;
  "extra"?: string;
  "mute"?: boolean;
  "show_type"?: number;
  "toast_msg"?: string;
  "transcode"?: number;
  [key: string]: unknown;
};
  "share_list_status"?: number;
  [key: string]: unknown;
};
  "aweme_id"?: string;
  "aweme_type"?: number;
  "banners"?: unknown;
  "behind_the_song_music_ids"?: unknown;
  "behind_the_song_video_music_ids"?: unknown;
  "bodydance_score"?: number;
  "branded_content_accounts"?: unknown;
  "cc_template_info"?: {
  "author_name"?: string;
  "clip_count"?: number;
  "desc"?: string;
  "duration_milliseconds"?: number;
  "match_type"?: string;
  "music_copyright"?: boolean;
  "onelink"?: string;
  "related_music_id"?: string;
  "schema_extra"?: string;
  "style_type"?: number;
  "template_id"?: string;
  [key: string]: unknown;
};
  "cha_list"?: Array<{
  "author"?: {
  "account_labels"?: unknown;
  "ad_cover_url"?: unknown;
  "advance_feature_item_order"?: unknown;
  "advanced_feature_info"?: unknown;
  "bold_fields"?: unknown;
  "can_message_follow_status_list"?: unknown;
  "can_set_geofencing"?: unknown;
  "cha_list"?: unknown;
  "cover_url"?: unknown;
  "events"?: unknown;
  "followers_detail"?: unknown;
  "geofencing"?: unknown;
  "homepage_bottom_toast"?: unknown;
  "item_list"?: unknown;
  "mutual_relation_avatars"?: unknown;
  "need_points"?: unknown;
  "platform_sync_info"?: unknown;
  "relative_users"?: unknown;
  "search_highlight"?: unknown;
  "shield_edit_field_info"?: unknown;
  "type_label"?: unknown;
  "user_profile_guide"?: unknown;
  "user_tags"?: unknown;
  "white_cover_url"?: unknown;
  [key: string]: unknown;
};
  "banner_list"?: unknown;
  "cha_attrs"?: unknown;
  "cha_name"?: string;
  "cid"?: string;
  "collect_stat"?: number;
  "connect_music"?: Array<unknown>;
  "desc"?: string;
  "extra_attr"?: {
  "is_live"?: boolean;
  [key: string]: unknown;
};
  "hashtag_profile"?: string;
  "is_challenge"?: number;
  "is_commerce"?: boolean;
  "is_pgcshow"?: boolean;
  "schema"?: string;
  "search_highlight"?: unknown;
  "share_info"?: {
  "bool_persist"?: number;
  "now_invitation_card_image_urls"?: unknown;
  "share_desc"?: string;
  "share_desc_info"?: string;
  "share_quote"?: string;
  "share_signature_desc"?: string;
  "share_signature_url"?: string;
  "share_title"?: string;
  "share_title_myself"?: string;
  "share_title_other"?: string;
  "share_url"?: string;
  [key: string]: unknown;
};
  "show_items"?: unknown;
  "sub_type"?: number;
  "type"?: number;
  "use_count"?: number;
  "user_count"?: number;
  "view_count"?: number;
  [key: string]: unknown;
}>;
  "challenge_position"?: unknown;
  "cmt_swt"?: boolean;
  "collect_stat"?: number;
  "comment_config"?: {
  "comment_panel_show_tab_config"?: unknown;
  "emoji_recommend_list"?: unknown;
  "long_press_recommend_list"?: unknown;
  "preload"?: {
  "preds"?: string;
  [key: string]: unknown;
};
  "quick_comment"?: {
  "enabled"?: boolean;
  [key: string]: unknown;
};
  "quick_comment_emoji_recommend_list"?: unknown;
  [key: string]: unknown;
};
  "commerce_config_data"?: unknown;
  "commerce_info"?: {
  "adv_promotable"?: boolean;
  "auction_ad_invited"?: boolean;
  "branded_content_type"?: number;
  "with_comment_filter_words"?: boolean;
  [key: string]: unknown;
};
  "content_desc"?: string;
  "content_desc_extra"?: Array<unknown>;
  "content_model"?: {
  "custom_biz"?: {
  "aweme_trace"?: string;
  [key: string]: unknown;
};
  "standard_biz"?: {
  "e_commerce"?: {
  "ttec_content_tag"?: {
  "recommendation_tag_consumer_str"?: string;
  "recommendation_tag_creator_str"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "tts_voice_info"?: {
  "tts_voice_attr"?: string;
  "tts_voice_reuse_params"?: string;
  [key: string]: unknown;
};
  "vc_filter_info"?: {
  "vc_filter_attr"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "content_original_type"?: number;
  "content_size_type"?: number;
  "content_type"?: string;
  "cover_labels"?: unknown;
  "create_time"?: number;
  "creation_info"?: {
  "creation_used_functions"?: Array<string>;
  [key: string]: unknown;
};
  "desc"?: string;
  "desc_language"?: string;
  "distance"?: string;
  "distribute_type"?: number;
  "follow_up_publish_from_id"?: number;
  "geofencing"?: unknown;
  "geofencing_regions"?: unknown;
  "green_screen_materials"?: unknown;
  "group_id"?: string;
  "has_danmaku"?: boolean;
  "has_promote_entry"?: number;
  "has_vs_entry"?: boolean;
  "have_dashboard"?: boolean;
  "hybrid_label"?: unknown;
  "image_infos"?: unknown;
  "interact_permission"?: {
  "allow_adding_as_post"?: {
  "status"?: number;
  [key: string]: unknown;
};
  "allow_adding_to_story"?: number;
  "allow_create_sticker"?: {
  "status"?: number;
  [key: string]: unknown;
};
  "allow_story_switch_to_post"?: {
  [key: string]: unknown;
};
  "duet"?: number;
  "duet_privacy_setting"?: number;
  "stitch"?: number;
  "stitch_privacy_setting"?: number;
  "upvote"?: number;
  [key: string]: unknown;
};
  "interaction_stickers"?: unknown;
  "is_ads"?: boolean;
  "is_description_translatable"?: boolean;
  "is_hash_tag"?: number;
  "is_nff_or_nr"?: boolean;
  "is_pgcshow"?: boolean;
  "is_preview"?: number;
  "is_relieve"?: boolean;
  "is_text_sticker_translatable"?: boolean;
  "is_title_translatable"?: boolean;
  "is_top"?: number;
  "is_vr"?: boolean;
  "item_comment_settings"?: number;
  "item_duet"?: number;
  "item_react"?: number;
  "item_stitch"?: number;
  "label_music_starter_text"?: string;
  "label_top"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "label_top_text"?: unknown;
  "long_video"?: unknown;
  "main_arch_common"?: string;
  "mask_infos"?: Array<unknown>;
  "misc_info"?: string;
  "music"?: {
  "album"?: string;
  "allow_offline_music_to_detail_page"?: boolean;
  "artists"?: Array<unknown>;
  "audition_duration"?: number;
  "author"?: string;
  "author_deleted"?: boolean;
  "author_position"?: unknown;
  "binded_challenge_id"?: number;
  "can_be_stitched"?: boolean;
  "can_not_reuse"?: boolean;
  "collect_stat"?: number;
  "commercial_right_type"?: number;
  "cover_large"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "cover_medium"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "cover_thumb"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "create_time"?: number;
  "dmv_auto_show"?: boolean;
  "duration"?: number;
  "duration_high_precision"?: {
  "audition_duration_precision"?: number;
  "duration_precision"?: number;
  "shoot_duration_precision"?: number;
  "video_duration_precision"?: number;
  [key: string]: unknown;
};
  "external_song_info"?: Array<unknown>;
  "extra"?: string;
  "has_commerce_right"?: boolean;
  "id"?: number;
  "id_str"?: string;
  "is_audio_url_with_cookie"?: boolean;
  "is_author_artist"?: boolean;
  "is_commerce_music"?: boolean;
  "is_matched_metadata"?: boolean;
  "is_original"?: boolean;
  "is_original_sound"?: boolean;
  "is_pgc"?: boolean;
  "is_play_music"?: boolean;
  "is_shooting_allow"?: boolean;
  "language"?: string;
  "log_extra"?: string;
  "lyric_short_position"?: unknown;
  "matched_song"?: {
  "author"?: string;
  "cover_medium"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "full_duration"?: number;
  "h5_url"?: string;
  "id"?: string;
  "performers"?: unknown;
  "title"?: string;
  [key: string]: unknown;
};
  "meme_song_info"?: {
  [key: string]: unknown;
};
  "mid"?: string;
  "multi_bit_rate_play_info"?: unknown;
  "music_release_info"?: {
  "group_release_date"?: number;
  "is_new_release_song"?: boolean;
  [key: string]: unknown;
};
  "mute_share"?: boolean;
  "offline_desc"?: string;
  "owner_handle"?: string;
  "owner_nickname"?: string;
  "play_url"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "position"?: unknown;
  "prevent_download"?: boolean;
  "preview_end_time"?: number;
  "preview_start_time"?: number;
  "recommend_status"?: number;
  "search_highlight"?: unknown;
  "shoot_duration"?: number;
  "source_platform"?: number;
  "status"?: number;
  "strong_beat_url"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "style_value"?: Array<number>;
  "tag_list"?: unknown;
  "theme_value"?: Array<number>;
  "title"?: string;
  "tt_to_dsp_song_infos"?: unknown;
  "uncert_artists"?: unknown;
  "user_count"?: number;
  "video_duration"?: number;
  [key: string]: unknown;
};
  "music_begin_time_in_ms"?: number;
  "music_end_time_in_ms"?: number;
  "music_selected_from"?: string;
  "music_title_style"?: number;
  "music_volume"?: string;
  "need_trim_step"?: boolean;
  "need_vs_entry"?: boolean;
  "nickname_position"?: unknown;
  "origin_comment_ids"?: unknown;
  "origin_volume"?: string;
  "original_client_text"?: {
  "markup_text"?: string;
  "text_extra"?: Array<{
  "hashtag_id"?: string;
  "hashtag_name"?: string;
  "is_commerce"?: boolean;
  "sec_uid"?: string;
  "tag_id"?: string;
  "type"?: number;
  "user_id"?: string;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  "picked_users"?: Array<unknown>;
  "playlist_blocked"?: boolean;
  "position"?: unknown;
  "prevent_download"?: boolean;
  "promote_capcut_toggle"?: number;
  "promote_icon_text"?: string;
  "promote_toast"?: string;
  "promote_toast_key"?: string;
  "question_list"?: unknown;
  "quick_reply_emojis"?: Array<string>;
  "rate"?: number;
  "reference_tts_voice_ids"?: unknown;
  "reference_voice_filter_ids"?: unknown;
  "region"?: string;
  "retry_type"?: number;
  "risk_infos"?: {
  "content"?: string;
  "risk_sink"?: boolean;
  "type"?: number;
  "vote"?: boolean;
  "warn"?: boolean;
  [key: string]: unknown;
};
  "share_info"?: {
  "bool_persist"?: number;
  "now_invitation_card_image_urls"?: unknown;
  "share_desc"?: string;
  "share_desc_info"?: string;
  "share_link_desc"?: string;
  "share_quote"?: string;
  "share_signature_desc"?: string;
  "share_signature_url"?: string;
  "share_title"?: string;
  "share_title_myself"?: string;
  "share_title_other"?: string;
  "share_url"?: string;
  "whatsapp_desc"?: string;
  [key: string]: unknown;
};
  "share_url"?: string;
  "shoot_tab_name"?: string;
  "social_interaction_blob"?: {
  "auxiliary_model_content"?: string;
  [key: string]: unknown;
};
  "solaria_profile"?: {
  "profile"?: string;
  [key: string]: unknown;
};
  "sort_label"?: string;
  "statistics"?: {
  "aweme_id"?: string;
  "collect_count"?: number;
  "comment_count"?: number;
  "digg_count"?: number;
  "download_count"?: number;
  "forward_count"?: number;
  "lose_comment_count"?: number;
  "lose_count"?: number;
  "play_count"?: number;
  "repost_count"?: number;
  "share_count"?: number;
  "whatsapp_share_count"?: number;
  [key: string]: unknown;
};
  "status"?: {
  "allow_comment"?: boolean;
  "allow_share"?: boolean;
  "aweme_id"?: string;
  "download_status"?: number;
  "in_reviewing"?: boolean;
  "is_delete"?: boolean;
  "is_prohibited"?: boolean;
  "private_status"?: number;
  "review_result"?: {
  "review_status"?: number;
  [key: string]: unknown;
};
  "reviewed"?: number;
  "self_see"?: boolean;
  [key: string]: unknown;
};
  "support_danmaku"?: boolean;
  "text_extra"?: Array<{
  "end"?: number;
  "hashtag_id"?: string;
  "hashtag_name"?: string;
  "is_commerce"?: boolean;
  "sec_uid"?: string;
  "start"?: number;
  "type"?: number;
  "user_id"?: string;
  [key: string]: unknown;
}>;
  "text_sticker_major_lang"?: string;
  "title_language"?: string;
  "ttec_suggest_words"?: {
  "ttec_suggest_words"?: unknown;
  [key: string]: unknown;
};
  "tts_voice_ids"?: unknown;
  "ttt_product_recall_type"?: number;
  "uniqid_position"?: unknown;
  "upvote_info"?: {
  "friends_recall_info"?: string;
  "repost_initiate_score"?: number;
  "user_upvoted"?: boolean;
  [key: string]: unknown;
};
  "upvote_preload"?: {
  "need_pull_upvote_info"?: boolean;
  [key: string]: unknown;
};
  "used_full_song"?: boolean;
  "user_digged"?: number;
  "video"?: {
  "CoverTsp"?: number;
  "ai_dynamic_cover"?: {
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  [key: string]: unknown;
};
  "ai_dynamic_cover_bak"?: {
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  [key: string]: unknown;
};
  "animated_cover"?: {
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  [key: string]: unknown;
};
  "big_thumbs"?: Array<unknown>;
  "bit_rate"?: Array<{
  "HDR_bit"?: string;
  "HDR_type"?: string;
  "bit_rate"?: number;
  "dub_infos"?: unknown;
  "fps"?: number;
  "gear_name"?: string;
  "is_bytevc1"?: number;
  "play_addr"?: {
  "data_size"?: number;
  "file_cs"?: string;
  "file_hash"?: string;
  "height"?: number;
  "uri"?: string;
  "url_key"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "quality_type"?: number;
  "video_extra"?: string;
  [key: string]: unknown;
}>;
  "bit_rate_audio"?: Array<unknown>;
  "cdn_url_expired"?: number;
  "cla_info"?: {
  "caption_infos"?: unknown;
  "captions_type"?: number;
  "creator_edited_caption_id"?: number;
  "enable_auto_caption"?: number;
  "has_original_audio"?: number;
  "hide_original_caption"?: boolean;
  "no_caption_reason"?: number;
  "vertical_positions"?: unknown;
  [key: string]: unknown;
};
  "cover"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "cover_is_custom"?: boolean;
  "duration"?: number;
  "dynamic_cover"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "has_watermark"?: boolean;
  "height"?: number;
  "is_bytevc1"?: number;
  "is_callback"?: boolean;
  "meta"?: string;
  "need_set_token"?: boolean;
  "origin_cover"?: {
  "height"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "play_addr"?: {
  "data_size"?: number;
  "file_cs"?: string;
  "file_hash"?: string;
  "height"?: number;
  "uri"?: string;
  "url_key"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "play_addr_bytevc1"?: {
  "data_size"?: number;
  "file_cs"?: string;
  "file_hash"?: string;
  "height"?: number;
  "uri"?: string;
  "url_key"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "play_addr_h264"?: {
  "data_size"?: number;
  "file_cs"?: string;
  "file_hash"?: string;
  "height"?: number;
  "uri"?: string;
  "url_key"?: string;
  "url_list"?: Array<string>;
  "url_prefix"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "ratio"?: string;
  "source_HDR_type"?: number;
  "tags"?: unknown;
  "width"?: number;
  [key: string]: unknown;
};
  "video_control"?: {
  "allow_download"?: boolean;
  "allow_duet"?: boolean;
  "allow_dynamic_wallpaper"?: boolean;
  "allow_music"?: boolean;
  "allow_react"?: boolean;
  "allow_stitch"?: boolean;
  "draft_progress_bar"?: number;
  "prevent_download_type"?: number;
  "share_type"?: number;
  "show_progress_bar"?: number;
  "timer_status"?: number;
  [key: string]: unknown;
};
  "video_labels"?: Array<unknown>;
  "video_text"?: Array<unknown>;
  "visual_search_info"?: {
  [key: string]: unknown;
};
  "voice_filter_ids"?: unknown;
  "with_promotional_music"?: boolean;
  "without_watermark"?: boolean;
  [key: string]: unknown;
}>;
  "can_pin_video"?: boolean;
  "cursor"?: number;
  "extra"?: {
  "fatal_item_ids"?: Array<unknown>;
  "logid"?: string;
  "now"?: number;
  [key: string]: unknown;
};
  "has_more"?: number;
  "log_pb"?: {
  "impr_id"?: string;
  [key: string]: unknown;
};
  "need_lazy_loading"?: boolean;
  "status_code"?: number;
  "status_msg"?: string;
  [key: string]: unknown;
};

export type GetV1TiktokGetTrendingFeedParams = {
  "region": string;
  "trim"?: boolean;
};

export type GetV1TiktokGetTrendingFeedResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "aweme_list"?: Array<({
  "aweme_id"?: string;
  "desc"?: string;
  "desc_language"?: string;
  "region"?: string;
  "statistics"?: {
  "aweme_id"?: string;
  "comment_count"?: number;
  "digg_count"?: number;
  "download_count"?: number;
  "play_count"?: number;
  "share_count"?: number;
  "forward_count"?: number;
  "lose_count"?: number;
  "lose_comment_count"?: number;
  "whatsapp_share_count"?: number;
  "collect_count"?: number;
  "repost_count"?: number;
  [key: string]: unknown;
};
  "video"?: {
  "play_addr"?: {
  "uri"?: string;
  "url_list"?: Array<string>;
  "width"?: number;
  "height"?: number;
  "url_key"?: string;
  "url_prefix"?: unknown;
  [key: string]: unknown;
};
  "cover"?: {
  "uri"?: string;
  "url_list"?: Array<string>;
  "width"?: number;
  "height"?: number;
  "url_prefix"?: unknown;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "image_post_info"?: {
  "images"?: Array<{
  "display_image"?: {
  "uri"?: string;
  "url_list"?: Array<string>;
  "width"?: number;
  "height"?: number;
  "url_prefix"?: unknown;
  "preview"?: {
  "data"?: string;
  "preview_type"?: number;
  "meta_key"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  [key: string]: unknown;
}>;
  "title"?: string;
  "post_extra"?: string;
  [key: string]: unknown;
};
  "author"?: {
  "uid"?: string;
  "short_id"?: string;
  "nickname"?: string;
  "signature"?: string;
  "avatar_thumb"?: {
  "uri"?: string;
  "url_list"?: Array<string>;
  "width"?: number;
  "height"?: number;
  "url_prefix"?: unknown;
  [key: string]: unknown;
};
  "avatar_medium"?: {
  "uri"?: string;
  "url_list"?: Array<string>;
  "width"?: number;
  "height"?: number;
  "url_prefix"?: unknown;
  [key: string]: unknown;
};
  "region"?: string;
  "language"?: string;
  "sec_uid"?: string;
  "social_info"?: string;
  "events"?: unknown;
  [key: string]: unknown;
};
  "create_time"?: number;
  "is_ad"?: boolean;
  "is_eligible_for_commission"?: boolean;
  "create_time_utc"?: string;
  "url"?: string;
  [key: string]: unknown;
}) | ({
  "aweme_id"?: string;
  "desc"?: string;
  "desc_language"?: string;
  "region"?: string;
  "statistics"?: {
  "aweme_id"?: string;
  "comment_count"?: number;
  "digg_count"?: number;
  "download_count"?: number;
  "play_count"?: number;
  "share_count"?: number;
  "forward_count"?: number;
  "lose_count"?: number;
  "lose_comment_count"?: number;
  "whatsapp_share_count"?: number;
  "collect_count"?: number;
  "repost_count"?: number;
  [key: string]: unknown;
};
  "video"?: {
  "play_addr"?: {
  "uri"?: string;
  "url_list"?: Array<string>;
  "width"?: number;
  "height"?: number;
  "url_key"?: string;
  "data_size"?: number;
  "file_hash"?: string;
  "url_prefix"?: unknown;
  [key: string]: unknown;
};
  "download_addr"?: {
  "uri"?: string;
  "url_list"?: Array<string>;
  "width"?: number;
  "height"?: number;
  "data_size"?: number;
  "url_prefix"?: unknown;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "author"?: {
  "uid"?: string;
  "short_id"?: string;
  "nickname"?: string;
  "signature"?: string;
  "follow_status"?: number;
  "is_block"?: boolean;
  "custom_verify"?: string;
  "unique_id"?: string;
  "region"?: string;
  "is_discipline_member"?: boolean;
  "secret"?: number;
  "language"?: string;
  "type_label"?: Array<unknown>;
  "relative_users"?: unknown;
  "cha_list"?: unknown;
  "sec_uid"?: string;
  [key: string]: unknown;
};
  "create_time"?: number;
  "is_ad"?: boolean;
  "is_eligible_for_commission"?: boolean;
  "create_time_utc"?: string;
  "url"?: string;
  [key: string]: unknown;
})>;
  [key: string]: unknown;
};

export type GetV1TiktokShopSearchParams = {
  "query": string;
  "page"?: number;
  "region"?: "US" | "GB" | "DE" | "FR" | "IT" | "ID" | "MY" | "MX" | "PH" | "SG" | "ES" | "TH" | "VN" | "BR" | "JP" | "IE";
};

export type GetV1TiktokShopSearchResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "query"?: string;
  "total_products"?: number;
  "products"?: Array<({
  "product_id"?: string;
  "title"?: string;
  "image"?: {
  "height"?: number;
  "width"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  [key: string]: unknown;
};
  "product_price_info"?: {
  "sku_id"?: string;
  "symbol_position"?: number;
  "show_currency_space"?: boolean;
  "currency_show_mode"?: number;
  "currency_name"?: string;
  "currency_symbol"?: string;
  "sale_price_decimal"?: string;
  "sale_price_format"?: string;
  "single_product_price_format"?: string;
  "single_product_price_decimal"?: string;
  "sale_price_integer_part_format"?: string;
  "sale_price_decimal_part_format"?: string;
  "decimal_point_symbol"?: string;
  "promotion_deduction_details"?: {
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "rate_info"?: {
  "score"?: number;
  "review_count"?: string;
  [key: string]: unknown;
};
  "sold_info"?: {
  "sold_count"?: number;
  [key: string]: unknown;
};
  "seller_info"?: {
  "seller_id"?: string;
  "shop_name"?: string;
  "shop_logo"?: {
  "height"?: number;
  "width"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "seo_url"?: {
  "updated_at"?: string;
  "canonical_url"?: string;
  "slug"?: string;
  "type"?: number;
  "version"?: number;
  [key: string]: unknown;
};
  [key: string]: unknown;
}) | ({
  "product_id"?: string;
  "title"?: string;
  "image"?: {
  "height"?: number;
  "width"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  [key: string]: unknown;
};
  "product_price_info"?: {
  "sku_id"?: string;
  "symbol_position"?: number;
  "show_currency_space"?: boolean;
  "currency_show_mode"?: number;
  "currency_name"?: string;
  "currency_symbol"?: string;
  "sale_price_decimal"?: string;
  "origin_price_decimal"?: string;
  "sale_price_format"?: string;
  "origin_price_format"?: string;
  "discount_format"?: string;
  "discount_decimal"?: string;
  "reduce_price_format"?: string;
  "single_product_price_format"?: string;
  "single_product_price_decimal"?: string;
  "sale_price_integer_part_format"?: string;
  "sale_price_decimal_part_format"?: string;
  "decimal_point_symbol"?: string;
  "promotion_deduction_details"?: {
  "seller_subtotal_deduction"?: string;
  "seller_subtotal_deduction_decimal"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "rate_info"?: {
  "score"?: number;
  "review_count"?: string;
  [key: string]: unknown;
};
  "sold_info"?: {
  "sold_count"?: number;
  [key: string]: unknown;
};
  "seller_info"?: {
  "seller_id"?: string;
  "shop_name"?: string;
  "shop_logo"?: {
  "height"?: number;
  "width"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "seo_url"?: {
  "updated_at"?: string;
  "canonical_url"?: string;
  "slug"?: string;
  "type"?: number;
  "version"?: number;
  [key: string]: unknown;
};
  [key: string]: unknown;
})>;
  [key: string]: unknown;
};

export type GetV1TiktokShopProductsParams = {
  "url": string;
  "cursor"?: string;
  "sort_by"?: "top" | "new_releases";
  "region"?: "US" | "GB" | "DE" | "FR" | "IT" | "ID" | "MY" | "MX" | "PH" | "SG" | "ES" | "TH" | "VN" | "BR" | "JP" | "IE";
};

export type GetV1TiktokShopProductsResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "shopInfo"?: {
  "seller_id"?: string;
  "sold_count"?: number;
  "on_sell_product_count"?: number;
  "review_count"?: number;
  "global_seller_id"?: string;
  "global_sold_count"?: string;
  "followers_count"?: string;
  "video_count"?: string;
  "enable_follow"?: boolean;
  "shop_name"?: string;
  "shop_logo"?: {
  "height"?: number;
  "width"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  [key: string]: unknown;
};
  "shop_rating"?: string;
  "shop_link"?: string;
  "format_sold_count"?: string;
  "region"?: string;
  "display_on_sell_product_count"?: string;
  "format_global_sold_count"?: string;
  "shop_slogan"?: string;
  "format_followers_count"?: string;
  "format_video_count"?: string;
  "store_sub_score"?: Array<({
  "score"?: number;
  "type"?: number;
  "score_percentage"?: string;
  "high_light_tag"?: number;
  "platform_rate_type"?: number;
  [key: string]: unknown;
}) | ({
  "score"?: number;
  "type"?: number;
  "score_percentage"?: string;
  "platform_rate_type"?: number;
  [key: string]: unknown;
})>;
  "worst_rating"?: string;
  "best_rating"?: string;
  "creator_name"?: string;
  "desc"?: string;
  [key: string]: unknown;
};
  "products"?: Array<{
  "product_id"?: string;
  "title"?: string;
  "image"?: {
  "height"?: number;
  "width"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  [key: string]: unknown;
};
  "product_price_info"?: {
  "sku_id"?: string;
  "symbol_position"?: number;
  "show_currency_space"?: boolean;
  "currency_show_mode"?: number;
  "currency_name"?: string;
  "currency_symbol"?: string;
  "sale_price_decimal"?: string;
  "origin_price_decimal"?: string;
  "sale_price_format"?: string;
  "origin_price_format"?: string;
  "discount_format"?: string;
  "discount_decimal"?: string;
  "reduce_price_format"?: string;
  "single_product_price_format"?: string;
  "single_product_price_decimal"?: string;
  "sale_price_integer_part_format"?: string;
  "sale_price_decimal_part_format"?: string;
  "decimal_point_symbol"?: string;
  "promotion_deduction_details"?: {
  "seller_subtotal_deduction"?: string;
  "seller_subtotal_deduction_decimal"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "rate_info"?: {
  "score"?: number;
  "review_count"?: string;
  [key: string]: unknown;
};
  "sold_info"?: {
  "sold_count"?: number;
  [key: string]: unknown;
};
  "seller_info"?: {
  "seller_id"?: string;
  "shop_name"?: string;
  "shop_logo"?: {
  "height"?: number;
  "width"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "seo_url"?: {
  "updated_at"?: string;
  "canonical_url"?: string;
  "slug"?: string;
  "type"?: number;
  "version"?: number;
  [key: string]: unknown;
};
  [key: string]: unknown;
}>;
  "has_more"?: boolean;
  "cursor"?: string;
  [key: string]: unknown;
};

export type GetV1TiktokProductParams = {
  "url": string;
  "region"?: string;
};

export type GetV1TiktokProductResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "categories"?: Array<{
  "category_id"?: string;
  "level"?: number;
  "is_leaf"?: boolean;
  "parent_id"?: string;
  "category_name"?: string;
  "name_key"?: string;
  [key: string]: unknown;
}>;
  "sale_region"?: string;
  "error_code"?: number;
  "error_message"?: string;
  "product_info"?: {
  "product_id"?: string;
  "status"?: number;
  "seller"?: {
  "seller_id"?: string;
  "name"?: string;
  "avatar"?: {
  "height"?: number;
  "width"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  [key: string]: unknown;
};
  "product_count"?: number;
  "seller_location"?: string;
  "tiktok_id"?: string;
  "tiktok_url"?: string;
  [key: string]: unknown;
};
  "product_base"?: {
  "title"?: string;
  "desc_video"?: {
  "id"?: string;
  "duration"?: number;
  "post_url"?: string;
  "media_type"?: string;
  "video_infos"?: Array<{
  "main_url"?: string;
  "backup_url"?: string;
  "url_expire"?: number;
  "width"?: number;
  "height"?: number;
  "file_hash"?: string;
  "format"?: string;
  "size"?: number;
  "bitrate"?: number;
  "video_quality"?: string;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  "images"?: Array<{
  "height"?: number;
  "width"?: number;
  "thumb_uri"?: string;
  "thumb_url_list"?: Array<string>;
  "uri"?: string;
  "url_list"?: Array<string>;
  [key: string]: unknown;
}>;
  "sold_count"?: number;
  "price"?: {
  "original_price"?: string;
  "real_price"?: string;
  "discount"?: string;
  "need_icon"?: boolean;
  "is_interval_price"?: boolean;
  "show_hot_zone"?: boolean;
  "min_sku_price"?: string;
  "max_sku_price"?: string;
  "currency"?: string;
  "min_sku_original_price"?: string;
  "panel_schema"?: string;
  "currency_symbol"?: string;
  "symbol_position"?: number;
  "da_info"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "sale_props"?: Array<{
  "prop_id"?: string;
  "prop_name"?: string;
  "has_image"?: boolean;
  "sale_prop_values"?: Array<{
  "prop_value_id"?: string;
  "prop_value"?: string;
  "image"?: {
  "height"?: number;
  "width"?: number;
  "thumb_uri"?: string;
  "thumb_url_list"?: Array<string>;
  "uri"?: string;
  "url_list"?: Array<string>;
  [key: string]: unknown;
};
  [key: string]: unknown;
}>;
  [key: string]: unknown;
}>;
  "skus"?: Array<{
  "sku_id"?: string;
  "sku_name"?: unknown;
  "gtin"?: unknown;
  "sku_sale_props"?: Array<{
  "prop_id"?: string;
  "prop_name"?: string;
  "prop_value_id"?: string;
  "prop_value"?: string;
  [key: string]: unknown;
}>;
  "sale_prop_value_ids"?: string;
  "stock"?: number;
  "purchase_limit"?: number;
  "price"?: {
  "real_price"?: {
  "price_str"?: string;
  "price_val"?: string;
  "currency"?: string;
  "original_price"?: string;
  [key: string]: unknown;
};
  "original_price"?: string;
  "discount"?: string;
  "original_price_value"?: string;
  [key: string]: unknown;
};
  "need_icon"?: boolean;
  "add_to_cart_button"?: {
  "status"?: number;
  [key: string]: unknown;
};
  "warehouse_id"?: string;
  "quantity_property"?: {
  "default_add_cart_quantity"?: number;
  "quantity_minus_support_edit"?: boolean;
  [key: string]: unknown;
};
  "buy_button"?: {
  "desc"?: string;
  "default_desc"?: string;
  [key: string]: unknown;
};
  "minimum_buy_quantity"?: number;
  "promotion_limit_quantity"?: number;
  "deduction_text"?: string;
  "status"?: number;
  "pdp_button_area_id"?: string;
  "da_info"?: string;
  [key: string]: unknown;
}>;
  "product_detail_review"?: {
  "product_rating"?: number;
  "review_count"?: number;
  "review_items"?: Array<{
  "review"?: {
  "review_id"?: string;
  "rating"?: number;
  "display_text"?: string;
  "review_timestamp"?: string;
  "has_origin_text"?: boolean;
  "display_review_text"?: Array<{
  "text_type"?: number;
  "plain_text"?: string;
  [key: string]: unknown;
}>;
  "review_timestamp_fmt"?: string;
  "main_review_title"?: string;
  [key: string]: unknown;
};
  "sku_id"?: string;
  "sku_specification"?: string;
  "review_user"?: {
  "name"?: string;
  "avatar"?: {
  "url_list"?: Array<string>;
  [key: string]: unknown;
};
  "link"?: string;
  [key: string]: unknown;
};
  "is_owner"?: boolean;
  "is_anonymous"?: boolean;
  "review_source_type"?: number;
  "review_source_name"?: string;
  "link"?: string;
  "is_updated"?: boolean;
  "third_party_popup_title"?: string;
  "third_party_popup_content"?: string;
  "third_party_popup_button_text"?: string;
  [key: string]: unknown;
}>;
  "review_count_str"?: string;
  "review_count_str_v2"?: string;
  [key: string]: unknown;
};
  "seller_id"?: string;
  [key: string]: unknown;
};
  "shop_info"?: {
  "seller_id"?: string;
  "sold_count"?: number;
  "on_sell_product_count"?: number;
  "review_count"?: number;
  "global_seller_id"?: string;
  "global_sold_count"?: string;
  "followers_count"?: string;
  "video_count"?: string;
  "enable_follow"?: boolean;
  "shop_name"?: string;
  "shop_logo"?: {
  "height"?: number;
  "width"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  [key: string]: unknown;
};
  "shop_rating"?: string;
  "shop_link"?: string;
  "background"?: {
  "is_default"?: boolean;
  "image"?: {
  "height"?: number;
  "width"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  [key: string]: unknown;
};
  "shop_background_type"?: number;
  [key: string]: unknown;
};
  "format_sold_count"?: string;
  "region"?: string;
  "display_on_sell_product_count"?: string;
  "format_global_sold_count"?: string;
  "format_followers_count"?: string;
  "format_video_count"?: string;
  "store_sub_score"?: Array<({
  "score"?: number;
  "type"?: number;
  "score_percentage"?: string;
  "high_light_tag"?: number;
  "platform_rate_type"?: number;
  [key: string]: unknown;
}) | ({
  "score"?: number;
  "type"?: number;
  "score_percentage"?: string;
  "platform_rate_type"?: number;
  [key: string]: unknown;
})>;
  "worst_rating"?: string;
  "best_rating"?: string;
  "creator_name"?: string;
  "shop_identity_label"?: {
  "label_type"?: number;
  "identity_label_text"?: string;
  "identity_logo_light"?: {
  "height"?: number;
  "width"?: number;
  "ratio"?: number;
  "minetype"?: string;
  "uri"?: string;
  "url_list"?: Array<string>;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "desc"?: string;
  [key: string]: unknown;
};
  "shop_performance"?: Array<{
  "score_percentile"?: number;
  "type"?: number;
  [key: string]: unknown;
}>;
  "related_videos"?: Array<{
  "item_id"?: string;
  "height"?: number;
  "width"?: number;
  "duration"?: number;
  "author_id"?: string;
  "play_count"?: number;
  "like_count"?: number;
  "upload_time"?: string;
  "expiration_time"?: string;
  "title"?: string;
  "cover_image_url"?: string;
  "content_url"?: string;
  "author_name"?: string;
  "author_avatar_url"?: string;
  "bc_ad_label_text"?: string;
  "url"?: string;
  "author_url"?: string;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};

export type GetV1TiktokShopProductReviewsParams = {
  "url"?: string;
  "product_id"?: string;
  "region"?: string;
  "page"?: number;
};

export type GetV1TiktokShopProductReviewsResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "has_more"?: boolean;
  "total_reviews"?: string;
  "product_reviews"?: Array<({
  "review_id"?: string;
  "product_id"?: string;
  "sku_id"?: string;
  "reviewer_id"?: string;
  "review_rating"?: number;
  "review_time"?: string;
  "is_verified_purchase"?: boolean;
  "is_incentivized_review"?: boolean;
  "product_name"?: string;
  "reviewer_name"?: string;
  "reviewer_avatar_url"?: string;
  "review_text"?: string;
  "display_image_url"?: string;
  "review_images"?: Array<string>;
  "sku_specification"?: string;
  "review_country"?: string;
  [key: string]: unknown;
}) | ({
  "review_id"?: string;
  "product_id"?: string;
  "sku_id"?: string;
  "review_rating"?: number;
  "review_time"?: string;
  "is_verified_purchase"?: boolean;
  "is_incentivized_review"?: boolean;
  "product_name"?: string;
  "reviewer_name"?: string;
  "review_text"?: string;
  "display_image_url"?: string;
  "review_images"?: Array<string>;
  "sku_specification"?: string;
  "review_country"?: string;
  [key: string]: unknown;
})>;
  "review_ratings"?: {
  "review_count"?: string;
  "overall_score"?: number;
  "rating_result"?: {
  "1"?: string;
  "2"?: string;
  "3"?: string;
  "4"?: string;
  "5"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  [key: string]: unknown;
};

export type GetV1TiktokUserShowcaseParams = {
  "handle": string;
  "region"?: string;
  "cursor"?: string;
};

export type GetV1TiktokUserShowcaseResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "products"?: Array<{
  "product_id"?: string;
  "title"?: string;
  "image"?: {
  "height"?: number;
  "width"?: number;
  "uri"?: string;
  "url_list"?: Array<string>;
  [key: string]: unknown;
};
  "product_price_info"?: {
  "sku_id"?: string;
  "symbol_position"?: number;
  "show_currency_space"?: boolean;
  "currency_show_mode"?: number;
  "currency_name"?: string;
  "currency_symbol"?: string;
  "sale_price_decimal"?: string;
  "origin_price_decimal"?: string;
  "sale_price_format"?: string;
  "origin_price_format"?: string;
  "discount_format"?: string;
  "discount_decimal"?: string;
  "single_product_price_format"?: string;
  "single_product_price_decimal"?: string;
  "sale_price_integer_part_format"?: string;
  "sale_price_decimal_part_format"?: string;
  "decimal_point_symbol"?: string;
  "promotion_deduction_details"?: {
  "seller_subtotal_deduction"?: string;
  "seller_subtotal_deduction_decimal"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "rate_info"?: {
  "score"?: number;
  "review_count"?: number;
  [key: string]: unknown;
};
  "sold_info"?: {
  "sold_count"?: number;
  [key: string]: unknown;
};
  "seller_info"?: {
  "seller_id"?: string;
  [key: string]: unknown;
};
  "seo_url"?: {
  "updated_at"?: unknown;
  "canonical_url"?: string;
  "slug"?: string;
  "type"?: number;
  "version"?: number;
  [key: string]: unknown;
};
  [key: string]: unknown;
}>;
  "cursor"?: string;
  [key: string]: unknown;
};

export type GetV1InstagramProfileParams = {
  "handle": string;
  "trim"?: boolean;
  "cache_max_age"?: "1d" | "3d" | "7d" | "14d" | "30d";
};

export type GetV1InstagramProfileResponse = ({
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "data"?: {
  "user"?: {
  "ai_agent_type"?: unknown;
  "biography"?: string;
  "bio_links"?: Array<{
  "title"?: string;
  "lynx_url"?: string;
  "url"?: string;
  "link_type"?: string;
  [key: string]: unknown;
}>;
  "fb_profile_biolink"?: unknown;
  "biography_with_entities"?: {
  "raw_text"?: string;
  "entities"?: Array<unknown>;
  [key: string]: unknown;
};
  "blocked_by_viewer"?: boolean;
  "restricted_by_viewer"?: unknown;
  "country_block"?: boolean;
  "eimu_id"?: string;
  "external_url"?: string;
  "external_url_linkshimmed"?: string;
  "edge_followed_by"?: {
  "count"?: number;
  [key: string]: unknown;
};
  "fbid"?: string;
  "followed_by_viewer"?: boolean;
  "edge_follow"?: {
  "count"?: number;
  [key: string]: unknown;
};
  "follows_viewer"?: boolean;
  "full_name"?: string;
  "group_metadata"?: unknown;
  "has_ar_effects"?: boolean;
  "has_clips"?: boolean;
  "has_guides"?: boolean;
  "has_channel"?: boolean;
  "has_blocked_viewer"?: boolean;
  "highlight_reel_count"?: number;
  "has_onboarded_to_text_post_app"?: boolean;
  "has_requested_viewer"?: boolean;
  "hide_like_and_view_counts"?: boolean;
  "id"?: string;
  "is_business_account"?: boolean;
  "is_professional_account"?: boolean;
  "is_supervision_enabled"?: boolean;
  "is_guardian_of_viewer"?: boolean;
  "is_supervised_by_viewer"?: boolean;
  "is_supervised_user"?: boolean;
  "is_embeds_disabled"?: boolean;
  "is_joined_recently"?: boolean;
  "guardian_id"?: unknown;
  "business_address_json"?: string;
  "business_contact_method"?: string;
  "business_email"?: unknown;
  "business_phone_number"?: unknown;
  "business_category_name"?: string;
  "overall_category_name"?: unknown;
  "category_enum"?: unknown;
  "category_name"?: string;
  "is_private"?: boolean;
  "is_verified"?: boolean;
  "is_verified_by_mv4b"?: boolean;
  "is_regulated_c18"?: boolean;
  "edge_mutual_followed_by"?: {
  "count"?: number;
  "edges"?: Array<unknown>;
  [key: string]: unknown;
};
  "pinned_channels_list_count"?: number;
  "profile_pic_url"?: string;
  "profile_pic_url_hd"?: string;
  "requested_by_viewer"?: boolean;
  "should_show_category"?: boolean;
  "should_show_public_contacts"?: boolean;
  "show_account_transparency_details"?: boolean;
  "show_text_post_app_badge"?: boolean;
  "remove_message_entrypoint"?: boolean;
  "transparency_label"?: unknown;
  "transparency_product"?: unknown;
  "username"?: string;
  "connected_fb_page"?: unknown;
  "pronouns"?: Array<unknown>;
  "edge_felix_video_timeline"?: {
  "count"?: number;
  "page_info"?: {
  "has_next_page"?: boolean;
  "end_cursor"?: unknown;
  [key: string]: unknown;
};
  "edges"?: Array<unknown>;
  [key: string]: unknown;
};
  "edge_owner_to_timeline_media"?: {
  "count"?: number;
  "page_info"?: {
  "has_next_page"?: boolean;
  "end_cursor"?: string;
  [key: string]: unknown;
};
  "edges"?: Array<{
  "node"?: {
  "__typename"?: string;
  "id"?: string;
  "shortcode"?: string;
  "dimensions"?: {
  "height"?: number;
  "width"?: number;
  [key: string]: unknown;
};
  "display_url"?: string;
  "edge_media_to_tagged_user"?: {
  "edges"?: Array<unknown>;
  [key: string]: unknown;
};
  "fact_check_overall_rating"?: unknown;
  "fact_check_information"?: unknown;
  "gating_info"?: unknown;
  "sharing_friction_info"?: {
  "should_have_sharing_friction"?: boolean;
  "bloks_app_url"?: unknown;
  [key: string]: unknown;
};
  "media_overlay_info"?: unknown;
  "media_preview"?: string;
  "owner"?: {
  "id"?: string;
  "username"?: string;
  [key: string]: unknown;
};
  "is_video"?: boolean;
  "has_upcoming_event"?: boolean;
  "accessibility_caption"?: unknown;
  "has_audio"?: boolean;
  "tracking_token"?: string;
  "video_url"?: string;
  "video_view_count"?: number;
  "edge_media_to_caption"?: {
  "edges"?: Array<unknown>;
  [key: string]: unknown;
};
  "edge_media_to_comment"?: {
  "count"?: number;
  [key: string]: unknown;
};
  "comments_disabled"?: boolean;
  "taken_at_timestamp"?: number;
  "edge_liked_by"?: {
  "count"?: number;
  [key: string]: unknown;
};
  "edge_media_preview_like"?: {
  "count"?: number;
  [key: string]: unknown;
};
  "location"?: unknown;
  "nft_asset_info"?: unknown;
  "thumbnail_src"?: string;
  "thumbnail_resources"?: Array<{
  "src"?: string;
  "config_width"?: number;
  "config_height"?: number;
  [key: string]: unknown;
}>;
  "felix_profile_grid_crop"?: unknown;
  "coauthor_producers"?: Array<unknown>;
  "pinned_for_users"?: Array<unknown>;
  "viewer_can_reshare"?: boolean;
  "like_and_view_counts_disabled"?: boolean;
  "product_type"?: string;
  "clips_music_attribution_info"?: {
  "artist_name"?: string;
  "song_name"?: string;
  "uses_original_audio"?: boolean;
  "should_mute_audio"?: boolean;
  "should_mute_audio_reason"?: string;
  "audio_id"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  "edge_saved_media"?: {
  "count"?: number;
  "page_info"?: {
  "has_next_page"?: boolean;
  "end_cursor"?: unknown;
  [key: string]: unknown;
};
  "edges"?: Array<unknown>;
  [key: string]: unknown;
};
  "edge_media_collections"?: {
  "count"?: number;
  "page_info"?: {
  "has_next_page"?: boolean;
  "end_cursor"?: unknown;
  [key: string]: unknown;
};
  "edges"?: Array<unknown>;
  [key: string]: unknown;
};
  "edge_related_profiles"?: {
  "edges"?: Array<{
  "node"?: {
  "id"?: string;
  "full_name"?: string;
  "is_private"?: boolean;
  "is_verified"?: boolean;
  "profile_pic_url"?: string;
  "username"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "status"?: string;
  [key: string]: unknown;
}) | ({
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "data"?: {
  "user"?: {
  "biography"?: string;
  "bio_links"?: Array<{
  "title"?: string;
  "lynx_url"?: string;
  "url"?: string;
  "link_type"?: string;
  [key: string]: unknown;
}>;
  "biography_with_entities"?: {
  "raw_text"?: string;
  "entities"?: Array<unknown>;
  [key: string]: unknown;
};
  "external_url"?: string;
  "edge_followed_by"?: {
  "count"?: number;
  [key: string]: unknown;
};
  "fbid"?: string;
  "edge_follow"?: {
  "count"?: number;
  [key: string]: unknown;
};
  "full_name"?: string;
  "id"?: string;
  "is_business_account"?: boolean;
  "is_professional_account"?: boolean;
  "business_address_json"?: {
  "city_name"?: string;
  "city_id"?: number;
  "latitude"?: number;
  "longitude"?: number;
  "street_address"?: unknown;
  "zip_code"?: unknown;
  [key: string]: unknown;
};
  "category_name"?: string;
  "is_private"?: boolean;
  "is_verified"?: boolean;
  "profile_pic_url"?: string;
  "profile_pic_url_hd"?: string;
  "username"?: string;
  "edge_felix_video_timeline"?: {
  "count"?: number;
  "page_info"?: {
  "has_next_page"?: boolean;
  "end_cursor"?: unknown;
  [key: string]: unknown;
};
  "edges"?: Array<unknown>;
  [key: string]: unknown;
};
  "edge_owner_to_timeline_media"?: {
  "count"?: number;
  "page_info"?: {
  "has_next_page"?: boolean;
  "end_cursor"?: string;
  [key: string]: unknown;
};
  "edges"?: Array<{
  "node"?: {
  "__typename"?: string;
  "id"?: string;
  "shortcode"?: string;
  "dimensions"?: {
  "height"?: number;
  "width"?: number;
  [key: string]: unknown;
};
  "display_url"?: string;
  "edge_media_to_tagged_user"?: {
  "edges"?: Array<unknown>;
  [key: string]: unknown;
};
  "fact_check_overall_rating"?: unknown;
  "fact_check_information"?: unknown;
  "gating_info"?: unknown;
  "sharing_friction_info"?: {
  "should_have_sharing_friction"?: boolean;
  "bloks_app_url"?: unknown;
  [key: string]: unknown;
};
  "media_overlay_info"?: unknown;
  "media_preview"?: string;
  "owner"?: {
  "id"?: string;
  "username"?: string;
  [key: string]: unknown;
};
  "is_video"?: boolean;
  "has_upcoming_event"?: boolean;
  "accessibility_caption"?: unknown;
  "dash_info"?: {
  "is_dash_eligible"?: boolean;
  "video_dash_manifest"?: string;
  "number_of_qualities"?: number;
  [key: string]: unknown;
};
  "has_audio"?: boolean;
  "tracking_token"?: string;
  "video_url"?: string;
  "video_view_count"?: number;
  "edge_media_to_caption"?: {
  "edges"?: Array<unknown>;
  [key: string]: unknown;
};
  "edge_media_to_comment"?: {
  "count"?: number;
  [key: string]: unknown;
};
  "comments_disabled"?: boolean;
  "taken_at_timestamp"?: number;
  "edge_liked_by"?: {
  "count"?: number;
  [key: string]: unknown;
};
  "edge_media_preview_like"?: {
  "count"?: number;
  [key: string]: unknown;
};
  "location"?: unknown;
  "nft_asset_info"?: unknown;
  "thumbnail_src"?: string;
  "thumbnail_tall_src"?: string;
  "thumbnail_resources"?: Array<{
  "src"?: string;
  "config_width"?: number;
  "config_height"?: number;
  [key: string]: unknown;
}>;
  "felix_profile_grid_crop"?: unknown;
  "tall_profile_grid_crop"?: unknown;
  "profile_grid_thumbnail_fitting_style"?: string;
  "coauthor_producers"?: Array<unknown>;
  "pinned_for_users"?: Array<unknown>;
  "viewer_can_reshare"?: boolean;
  "like_and_view_counts_disabled"?: boolean;
  "product_type"?: string;
  "clips_music_attribution_info"?: {
  "artist_name"?: string;
  "song_name"?: string;
  "uses_original_audio"?: boolean;
  "should_mute_audio"?: boolean;
  "should_mute_audio_reason"?: string;
  "audio_id"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  "edge_media_collections"?: {
  "count"?: number;
  "page_info"?: {
  "has_next_page"?: boolean;
  "end_cursor"?: unknown;
  [key: string]: unknown;
};
  "edges"?: Array<unknown>;
  [key: string]: unknown;
};
  "edge_related_profiles"?: {
  "edges"?: Array<{
  "node"?: {
  "id"?: string;
  "full_name"?: string;
  "is_private"?: boolean;
  "is_verified"?: boolean;
  "profile_pic_url"?: string;
  "username"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  [key: string]: unknown;
});

export type GetV1InstagramBasicProfileParams = {
  "userId"?: string;
  "cache_max_age"?: "1d" | "3d" | "7d" | "14d" | "30d";
};

export type GetV1InstagramBasicProfileResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "friendship_status"?: unknown;
  "gating"?: unknown;
  "is_memorialized"?: boolean;
  "is_private"?: boolean;
  "has_story_archive"?: unknown;
  "supervision_info"?: unknown;
  "is_regulated_c18"?: boolean;
  "regulated_news_in_locations"?: Array<unknown>;
  "bio_links"?: Array<unknown>;
  "linked_fb_info"?: unknown;
  "text_post_app_badge_label"?: string;
  "show_text_post_app_badge"?: boolean;
  "username"?: string;
  "text_post_new_post_count"?: unknown;
  "pk"?: string;
  "live_broadcast_visibility"?: unknown;
  "live_broadcast_id"?: unknown;
  "profile_pic_url"?: string;
  "hd_profile_pic_url_info"?: {
  "url"?: string;
  [key: string]: unknown;
};
  "is_unpublished"?: boolean;
  "latest_reel_media"?: number;
  "has_profile_pic"?: unknown;
  "profile_pic_genai_tool_info"?: Array<unknown>;
  "biography"?: string;
  "full_name"?: string;
  "is_verified"?: boolean;
  "show_account_transparency_details"?: boolean;
  "account_type"?: number;
  "follower_count"?: number;
  "mutual_followers_count"?: unknown;
  "profile_context_links_with_user_ids"?: unknown;
  "address_street"?: unknown;
  "city_name"?: unknown;
  "is_business"?: boolean;
  "zip"?: unknown;
  "biography_with_entities"?: {
  "entities"?: Array<unknown>;
  [key: string]: unknown;
};
  "category"?: unknown;
  "should_show_category"?: boolean;
  "account_badges"?: Array<unknown>;
  "ai_agent_type"?: unknown;
  "external_lynx_url"?: unknown;
  "external_url"?: string;
  "pronouns"?: Array<unknown>;
  "transparency_label"?: unknown;
  "transparency_product"?: unknown;
  "has_chaining"?: unknown;
  "remove_message_entrypoint"?: unknown;
  "fbid_v2"?: string;
  "is_embeds_disabled"?: boolean;
  "is_professional_account"?: unknown;
  "following_count"?: number;
  "media_count"?: number;
  "total_clips_count"?: number;
  "latest_besties_reel_media"?: unknown;
  "reel_media_seen_timestamp"?: unknown;
  "id"?: string;
  [key: string]: unknown;
};

export type GetV2InstagramUserPostsParams = {
  "handle": string;
  "next_max_id"?: string;
  "trim"?: boolean;
};

export type GetV2InstagramUserPostsResponse = ({
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "profile_grid_items"?: unknown;
  "profile_grid_items_cursor"?: unknown;
  "pinned_profile_grid_items_ids"?: unknown;
  "special_empty_state"?: unknown;
  "num_results"?: number;
  "more_available"?: boolean;
  "items"?: Array<{
  "pk"?: string;
  "id"?: string;
  "fbid"?: string;
  "device_timestamp"?: number;
  "caption_is_edited"?: boolean;
  "strong_id__"?: string;
  "deleted_reason"?: number;
  "has_shared_to_fb"?: number;
  "has_delayed_metadata"?: boolean;
  "mezql_token"?: string;
  "share_count_disabled"?: boolean;
  "should_request_ads"?: boolean;
  "is_reshare_of_text_post_app_media_in_ig"?: boolean;
  "integrity_review_decision"?: string;
  "client_cache_key"?: string;
  "is_visual_reply_commenter_notice_enabled"?: boolean;
  "like_and_view_counts_disabled"?: boolean;
  "is_post_live_clips_media"?: boolean;
  "is_quiet_post"?: boolean;
  "profile_grid_thumbnail_fitting_style"?: string;
  "comment_threading_enabled"?: boolean;
  "is_unified_video"?: boolean;
  "commerciality_status"?: string;
  "has_privately_liked"?: boolean;
  "filter_type"?: number;
  "taken_at"?: number;
  "created_at"?: string;
  "usertags"?: {
  "in"?: Array<{
  "position"?: Array<number>;
  "user"?: {
  "pk"?: string;
  "pk_id"?: string;
  "id"?: string;
  "username"?: string;
  "full_name"?: string;
  "is_private"?: boolean;
  "strong_id__"?: string;
  "is_verified"?: boolean;
  "profile_pic_id"?: string;
  "profile_pic_url"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  "photo_of_you"?: boolean;
  "can_see_insights_as_brand"?: boolean;
  "media_type"?: number;
  "code"?: string;
  "caption"?: {
  "bit_flags"?: number;
  "created_at"?: number;
  "created_at_utc"?: number;
  "did_report_as_spam"?: boolean;
  "is_ranked_comment"?: boolean;
  "pk"?: string;
  "share_enabled"?: boolean;
  "content_type"?: string;
  "media_id"?: string;
  "status"?: string;
  "type"?: number;
  "user_id"?: string;
  "strong_id__"?: string;
  "text"?: string;
  "user"?: {
  "pk"?: string;
  "pk_id"?: string;
  "id"?: string;
  "username"?: string;
  "full_name"?: string;
  "is_private"?: boolean;
  "is_unpublished"?: boolean;
  "strong_id__"?: string;
  "fbid_v2"?: string;
  "is_verified"?: boolean;
  "profile_pic_id"?: string;
  "profile_pic_url"?: string;
  [key: string]: unknown;
};
  "is_covered"?: boolean;
  "private_reply_status"?: number;
  [key: string]: unknown;
};
  "sharing_friction_info"?: {
  "bloks_app_url"?: unknown;
  "should_have_sharing_friction"?: boolean;
  "sharing_friction_payload"?: unknown;
  [key: string]: unknown;
};
  "timeline_pinned_user_ids"?: Array<unknown>;
  "play_count"?: number;
  "has_views_fetching"?: boolean;
  "ig_play_count"?: number;
  "creator_viewer_insights"?: Array<unknown>;
  "display_uri"?: string;
  "fb_user_tags"?: {
  "in"?: Array<unknown>;
  [key: string]: unknown;
};
  "coauthor_producers"?: Array<unknown>;
  "coauthor_producer_can_see_organic_insights"?: boolean;
  "invited_coauthor_producers"?: Array<unknown>;
  "is_in_profile_grid"?: boolean;
  "profile_grid_control_enabled"?: boolean;
  "media_cropping_info"?: {
  "four_by_three_crop"?: {
  "crop_left"?: number;
  "crop_right"?: number;
  "crop_top"?: number;
  "crop_bottom"?: number;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "user"?: {
  "fbid_v2"?: string;
  "feed_post_reshare_disabled"?: boolean;
  "full_name"?: string;
  "id"?: string;
  "is_private"?: boolean;
  "is_unpublished"?: boolean;
  "pk"?: string;
  "pk_id"?: string;
  "show_account_transparency_details"?: boolean;
  "strong_id__"?: string;
  "third_party_downloads_enabled"?: number;
  "username"?: string;
  "account_type"?: number;
  "account_badges"?: Array<unknown>;
  "fan_club_info"?: {
  "autosave_to_exclusive_highlight"?: unknown;
  "connected_member_count"?: unknown;
  "fan_club_id"?: unknown;
  "fan_club_name"?: unknown;
  "has_created_ssc"?: unknown;
  "has_enough_subscribers_for_ssc"?: unknown;
  "is_fan_club_gifting_eligible"?: unknown;
  "is_fan_club_referral_eligible"?: unknown;
  "is_free_trial_eligible"?: unknown;
  "largest_public_bc_id"?: unknown;
  "subscriber_count"?: unknown;
  "fan_consideration_page_revamp_eligiblity"?: unknown;
  [key: string]: unknown;
};
  "has_anonymous_profile_picture"?: boolean;
  "hd_profile_pic_url_info"?: {
  "height"?: number;
  "url"?: string;
  "width"?: number;
  [key: string]: unknown;
};
  "hd_profile_pic_versions"?: Array<{
  "height"?: number;
  "url"?: string;
  "width"?: number;
  [key: string]: unknown;
}>;
  "is_verified"?: boolean;
  "profile_pic_id"?: string;
  "profile_pic_url"?: string;
  "transparency_product_enabled"?: boolean;
  "is_embeds_disabled"?: boolean;
  [key: string]: unknown;
};
  "owner"?: {
  "fbid_v2"?: string;
  "feed_post_reshare_disabled"?: boolean;
  "full_name"?: string;
  "id"?: string;
  "is_private"?: boolean;
  "is_unpublished"?: boolean;
  "pk"?: string;
  "pk_id"?: string;
  "show_account_transparency_details"?: boolean;
  "strong_id__"?: string;
  "third_party_downloads_enabled"?: number;
  "username"?: string;
  "account_type"?: number;
  "can_see_quiet_post_attribution"?: boolean;
  "account_badges"?: Array<unknown>;
  "fan_club_info"?: {
  "autosave_to_exclusive_highlight"?: unknown;
  "connected_member_count"?: unknown;
  "fan_club_id"?: unknown;
  "fan_club_name"?: unknown;
  "has_created_ssc"?: unknown;
  "has_enough_subscribers_for_ssc"?: unknown;
  "is_fan_club_gifting_eligible"?: unknown;
  "is_fan_club_referral_eligible"?: unknown;
  "is_free_trial_eligible"?: unknown;
  "largest_public_bc_id"?: unknown;
  "subscriber_count"?: unknown;
  "fan_consideration_page_revamp_eligiblity"?: unknown;
  [key: string]: unknown;
};
  "has_anonymous_profile_picture"?: boolean;
  "hd_profile_pic_url_info"?: {
  "height"?: number;
  "url"?: string;
  "width"?: number;
  [key: string]: unknown;
};
  "hd_profile_pic_versions"?: Array<{
  "height"?: number;
  "url"?: string;
  "width"?: number;
  [key: string]: unknown;
}>;
  "is_verified"?: boolean;
  "profile_pic_id"?: string;
  "profile_pic_url"?: string;
  "transparency_product_enabled"?: boolean;
  "is_embeds_disabled"?: boolean;
  [key: string]: unknown;
};
  "image_versions2"?: {
  "candidates"?: Array<{
  "width"?: number;
  "height"?: number;
  "url"?: string;
  [key: string]: unknown;
}>;
  "additional_candidates"?: {
  "igtv_first_frame"?: {
  "width"?: number;
  "height"?: number;
  "url"?: string;
  [key: string]: unknown;
};
  "first_frame"?: {
  "width"?: number;
  "height"?: number;
  "url"?: string;
  [key: string]: unknown;
};
  "smart_frame"?: unknown;
  [key: string]: unknown;
};
  "scrubber_spritesheet_info_candidates"?: {
  "default"?: {
  "video_length"?: number;
  "thumbnail_width"?: number;
  "thumbnail_height"?: number;
  "thumbnail_duration"?: number;
  "sprite_urls"?: Array<string>;
  "thumbnails_per_row"?: number;
  "total_thumbnail_num_per_sprite"?: number;
  "max_thumbnails_per_sprite"?: number;
  "sprite_width"?: number;
  "sprite_height"?: number;
  "rendered_width"?: number;
  "file_size_kb"?: number;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "original_width"?: number;
  "original_height"?: number;
  "is_artist_pick"?: boolean;
  "media_reposter_bottomsheet_enabled"?: boolean;
  "enable_media_notes_production"?: boolean;
  "product_type"?: string;
  "is_paid_partnership"?: boolean;
  "music_metadata"?: unknown;
  "organic_tracking_token"?: string;
  "is_third_party_downloads_eligible"?: boolean;
  "ig_media_sharing_disabled"?: boolean;
  "are_remixes_crosspostable"?: boolean;
  "boost_unavailable_identifier"?: unknown;
  "boost_unavailable_reason"?: unknown;
  "boost_unavailable_reason_v2"?: Array<unknown>;
  "subscribe_cta_visible"?: boolean;
  "is_cutout_sticker_allowed"?: boolean;
  "cutout_sticker_info"?: Array<unknown>;
  "gen_ai_detection_method"?: {
  "detection_method"?: string;
  [key: string]: unknown;
};
  "fb_aggregated_like_count"?: number;
  "fb_aggregated_comment_count"?: number;
  "has_high_risk_gen_ai_inform_treatment"?: boolean;
  "open_carousel_show_follow_button"?: boolean;
  "is_tagged_media_shared_to_viewer_profile_grid"?: boolean;
  "should_show_author_pog_for_tagged_media_shared_to_profile_grid"?: boolean;
  "is_eligible_for_media_note_recs_nux"?: boolean;
  "is_social_ufi_disabled"?: boolean;
  "is_eligible_for_meta_ai_share"?: boolean;
  "meta_ai_suggested_prompts"?: Array<unknown>;
  "can_reply"?: boolean;
  "floating_context_items"?: Array<unknown>;
  "is_eligible_content_for_post_roll_ad"?: boolean;
  "is_open_to_public_submission"?: boolean;
  "can_view_more_preview_comments"?: boolean;
  "preview_comments"?: Array<unknown>;
  "comment_count"?: number;
  "hide_view_all_comment_entrypoint"?: boolean;
  "inline_composer_display_condition"?: string;
  "is_comments_gif_composer_enabled"?: boolean;
  "comment_inform_treatment"?: {
  "action_type"?: unknown;
  "should_have_inform_treatment"?: boolean;
  "text"?: string;
  "url"?: unknown;
  [key: string]: unknown;
};
  "has_liked"?: boolean;
  "like_count"?: number;
  "video_sticker_locales"?: Array<string>;
  "is_dash_eligible"?: number;
  "number_of_qualities"?: number;
  "video_versions"?: Array<{
  "bandwidth"?: unknown;
  "height"?: number;
  "type"?: number;
  "url"?: string;
  "width"?: number;
  [key: string]: unknown;
}>;
  "video_duration"?: number;
  "has_audio"?: boolean;
  "clips_tab_pinned_user_ids"?: Array<unknown>;
  "clips_metadata"?: {
  "breaking_content_info"?: unknown;
  "breaking_creator_info"?: unknown;
  "clips_creation_entry_point"?: string;
  "featured_label"?: unknown;
  "is_public_chat_welcome_video"?: boolean;
  "is_shared_to_fb"?: boolean;
  "professional_clips_upsell_type"?: number;
  "reels_on_the_rise_info"?: unknown;
  "show_tips"?: unknown;
  "achievements_info"?: {
  "num_earned_achievements"?: unknown;
  "show_achievements"?: boolean;
  [key: string]: unknown;
};
  "additional_audio_info"?: {
  "additional_audio_username"?: unknown;
  "audio_reattribution_info"?: {
  "should_allow_restore"?: boolean;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "asset_recommendation_info"?: unknown;
  "audio_ranking_info"?: {
  "best_audio_cluster_id"?: string;
  [key: string]: unknown;
};
  "audio_type"?: string;
  "branded_content_tag_info"?: {
  "can_add_tag"?: boolean;
  [key: string]: unknown;
};
  "challenge_info"?: unknown;
  "content_appreciation_info"?: {
  "enabled"?: boolean;
  "entry_point_container"?: unknown;
  [key: string]: unknown;
};
  "contextual_highlight_info"?: unknown;
  "cutout_sticker_info"?: Array<unknown>;
  "disable_use_in_clips_client_cache"?: boolean;
  "external_media_info"?: unknown;
  "is_fan_club_promo_video"?: unknown;
  "merchandising_pill_info"?: unknown;
  "music_canonical_id"?: string;
  "music_info"?: unknown;
  "nux_info"?: unknown;
  "original_sound_info"?: {
  "allow_creator_to_rename"?: boolean;
  "audio_asset_id"?: string;
  "attributed_custom_audio_asset_id"?: unknown;
  "can_remix_be_shared_to_fb"?: boolean;
  "can_remix_be_shared_to_fb_expansion"?: boolean;
  "duration_in_ms"?: number;
  "formatted_clips_media_count"?: unknown;
  "hide_remixing"?: boolean;
  "ig_artist"?: {
  "pk"?: string;
  "pk_id"?: string;
  "id"?: string;
  "username"?: string;
  "full_name"?: string;
  "is_private"?: boolean;
  "strong_id__"?: string;
  "is_verified"?: boolean;
  "profile_pic_id"?: string;
  "profile_pic_url"?: string;
  [key: string]: unknown;
};
  "is_audio_automatically_attributed"?: boolean;
  "is_eligible_for_audio_effects"?: boolean;
  "is_eligible_for_vinyl_sticker"?: boolean;
  "is_explicit"?: boolean;
  "is_original_audio_download_eligible"?: boolean;
  "is_reuse_disabled"?: boolean;
  "is_xpost_from_fb"?: boolean;
  "music_canonical_id"?: unknown;
  "oa_owner_is_music_artist"?: boolean;
  "original_audio_subtype"?: string;
  "original_audio_title"?: string;
  "original_media_id"?: string;
  "progressive_download_url"?: string;
  "should_mute_audio"?: boolean;
  "time_created"?: number;
  "trend_rank"?: unknown;
  "previous_trend_rank"?: unknown;
  "overlap_duration_in_ms"?: unknown;
  "audio_asset_start_time_in_ms"?: unknown;
  "audio_filter_infos"?: Array<unknown>;
  "audio_parts"?: Array<unknown>;
  "audio_parts_by_filter"?: Array<unknown>;
  "consumption_info"?: {
  "display_media_id"?: unknown;
  "is_bookmarked"?: boolean;
  "is_trending_in_clips"?: boolean;
  "should_mute_audio_reason"?: string;
  "should_mute_audio_reason_type"?: unknown;
  [key: string]: unknown;
};
  "xpost_fb_creator_info"?: unknown;
  "fb_downstream_use_xpost_metadata"?: {
  "downstream_use_xpost_deny_reason"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "originality_info"?: unknown;
  "reusable_text_attribute_string"?: string;
  "reusable_text_info"?: Array<{
  "id"?: string;
  "text"?: string;
  "start_time_ms"?: number;
  "end_time_ms"?: number;
  "width"?: number;
  "height"?: number;
  "offset_x"?: number;
  "offset_y"?: number;
  "z_index"?: number;
  "rotation_degree"?: number;
  "scale"?: number;
  "alignment"?: string;
  "colors"?: Array<{
  "count"?: number;
  "hex_rgba_color"?: string;
  [key: string]: unknown;
}>;
  "text_format_type"?: string;
  "font_size"?: number;
  "text_emphasis_mode"?: string;
  "is_animated"?: number;
  [key: string]: unknown;
}>;
  "shopping_info"?: unknown;
  "show_achievements"?: boolean;
  "template_info"?: unknown;
  "viewer_interaction_settings"?: unknown;
  [key: string]: unknown;
};
  "clips_text"?: Array<unknown>;
  "can_viewer_save"?: boolean;
  "can_viewer_reshare"?: boolean;
  "shop_routing_user_id"?: unknown;
  "is_organic_product_tagging_eligible"?: boolean;
  "igbio_product"?: unknown;
  "product_suggestions"?: Array<unknown>;
  "commerce_integrity_review_decision"?: string;
  "is_reuse_allowed"?: boolean;
  "has_more_comments"?: boolean;
  "max_num_visible_preview_comments"?: number;
  "explore_hide_comments"?: boolean;
  "url"?: string;
  [key: string]: unknown;
}>;
  "next_max_id"?: string;
  "user"?: {
  "pk"?: string;
  "pk_id"?: string;
  "username"?: string;
  "full_name"?: string;
  "is_private"?: boolean;
  "is_active_on_text_post_app"?: boolean;
  "strong_id__"?: string;
  "profile_grid_display_type"?: string;
  "id"?: string;
  "is_verified"?: boolean;
  "profile_pic_id"?: string;
  "profile_pic_url"?: string;
  [key: string]: unknown;
};
  "auto_load_more_enabled"?: boolean;
  "status"?: string;
  [key: string]: unknown;
}) | ({
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "items"?: Array<{
  "id"?: string;
  "code"?: string;
  "media_type"?: number;
  "taken_at"?: number;
  "caption"?: {
  "bit_flags"?: number;
  "created_at"?: number;
  "created_at_utc"?: number;
  "did_report_as_spam"?: boolean;
  "is_ranked_comment"?: boolean;
  "pk"?: string;
  "share_enabled"?: boolean;
  "content_type"?: string;
  "media_id"?: string;
  "status"?: string;
  "type"?: number;
  "user_id"?: string;
  "strong_id__"?: string;
  "text"?: string;
  "user"?: {
  "pk"?: string;
  "pk_id"?: string;
  "id"?: string;
  "full_name"?: string;
  "is_private"?: boolean;
  "is_unpublished"?: boolean;
  "strong_id__"?: string;
  "fbid_v2"?: string;
  "username"?: string;
  "is_verified"?: boolean;
  "profile_pic_id"?: string;
  "profile_pic_url"?: string;
  [key: string]: unknown;
};
  "is_covered"?: boolean;
  "private_reply_status"?: number;
  [key: string]: unknown;
};
  "play_count"?: number;
  "ig_play_count"?: number;
  "comment_count"?: number;
  "like_count"?: number;
  "display_uri"?: string;
  "user"?: {
  "fbid_v2"?: string;
  "feed_post_reshare_disabled"?: boolean;
  "full_name"?: string;
  "id"?: string;
  "is_private"?: boolean;
  "is_unpublished"?: boolean;
  "pk"?: string;
  "pk_id"?: string;
  "show_account_transparency_details"?: boolean;
  "strong_id__"?: string;
  "third_party_downloads_enabled"?: number;
  "account_type"?: number;
  "account_badges"?: Array<unknown>;
  "fan_club_info"?: {
  "autosave_to_exclusive_highlight"?: unknown;
  "connected_member_count"?: unknown;
  "fan_club_id"?: unknown;
  "fan_club_name"?: unknown;
  "has_created_ssc"?: unknown;
  "has_enough_subscribers_for_ssc"?: unknown;
  "is_fan_club_gifting_eligible"?: unknown;
  "is_fan_club_referral_eligible"?: unknown;
  "is_free_trial_eligible"?: unknown;
  "largest_public_bc_id"?: unknown;
  "subscriber_count"?: unknown;
  "fan_consideration_page_revamp_eligiblity"?: unknown;
  [key: string]: unknown;
};
  "has_anonymous_profile_picture"?: boolean;
  "hd_profile_pic_url_info"?: {
  "height"?: number;
  "url"?: string;
  "width"?: number;
  [key: string]: unknown;
};
  "hd_profile_pic_versions"?: Array<{
  "height"?: number;
  "url"?: string;
  "width"?: number;
  [key: string]: unknown;
}>;
  "is_verified"?: boolean;
  "profile_pic_id"?: string;
  "profile_pic_url"?: string;
  "transparency_product_enabled"?: boolean;
  "username"?: string;
  "is_embeds_disabled"?: boolean;
  "eligible_for_text_app_activation_badge"?: boolean;
  [key: string]: unknown;
};
  "owner"?: {
  "fbid_v2"?: string;
  "feed_post_reshare_disabled"?: boolean;
  "full_name"?: string;
  "id"?: string;
  "is_private"?: boolean;
  "is_unpublished"?: boolean;
  "pk"?: string;
  "pk_id"?: string;
  "show_account_transparency_details"?: boolean;
  "strong_id__"?: string;
  "third_party_downloads_enabled"?: number;
  "can_see_quiet_post_attribution"?: boolean;
  "account_type"?: number;
  "account_badges"?: Array<unknown>;
  "fan_club_info"?: {
  "autosave_to_exclusive_highlight"?: unknown;
  "connected_member_count"?: unknown;
  "fan_club_id"?: unknown;
  "fan_club_name"?: unknown;
  "has_created_ssc"?: unknown;
  "has_enough_subscribers_for_ssc"?: unknown;
  "is_fan_club_gifting_eligible"?: unknown;
  "is_fan_club_referral_eligible"?: unknown;
  "is_free_trial_eligible"?: unknown;
  "largest_public_bc_id"?: unknown;
  "subscriber_count"?: unknown;
  "fan_consideration_page_revamp_eligiblity"?: unknown;
  [key: string]: unknown;
};
  "has_anonymous_profile_picture"?: boolean;
  "hd_profile_pic_url_info"?: {
  "height"?: number;
  "url"?: string;
  "width"?: number;
  [key: string]: unknown;
};
  "hd_profile_pic_versions"?: Array<{
  "height"?: number;
  "url"?: string;
  "width"?: number;
  [key: string]: unknown;
}>;
  "is_verified"?: boolean;
  "profile_pic_id"?: string;
  "profile_pic_url"?: string;
  "transparency_product_enabled"?: boolean;
  "username"?: string;
  "is_embeds_disabled"?: boolean;
  "eligible_for_text_app_activation_badge"?: boolean;
  [key: string]: unknown;
};
  "image_versions2"?: {
  "additional_candidates"?: {
  "first_frame"?: {
  "height"?: number;
  "url"?: string;
  "width"?: number;
  [key: string]: unknown;
};
  "igtv_first_frame"?: {
  "height"?: number;
  "url"?: string;
  "width"?: number;
  [key: string]: unknown;
};
  "smart_frame"?: unknown;
  [key: string]: unknown;
};
  "candidates"?: Array<{
  "height"?: number;
  "url"?: string;
  "width"?: number;
  [key: string]: unknown;
}>;
  "scrubber_spritesheet_info_candidates"?: {
  "default"?: {
  "file_size_kb"?: number;
  "max_thumbnails_per_sprite"?: number;
  "rendered_width"?: number;
  "sprite_height"?: number;
  "sprite_urls"?: Array<string>;
  "sprite_width"?: number;
  "thumbnail_duration"?: number;
  "thumbnail_height"?: number;
  "thumbnail_width"?: number;
  "thumbnails_per_row"?: number;
  "total_thumbnail_num_per_sprite"?: number;
  "video_length"?: number;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "product_type"?: string;
  "music_metadata"?: unknown;
  "is_paid_partnership"?: boolean;
  "video_sticker_locales"?: Array<string>;
  "video_versions"?: Array<{
  "bandwidth"?: unknown;
  "height"?: number;
  "type"?: number;
  "url"?: string;
  "width"?: number;
  [key: string]: unknown;
}>;
  "video_duration"?: number;
  "has_audio"?: boolean;
  "url"?: string;
  [key: string]: unknown;
}>;
  "next_max_id"?: string;
  "num_results"?: number;
  "more_available"?: boolean;
  "user"?: {
  "pk"?: string;
  "pk_id"?: string;
  "full_name"?: string;
  "is_private"?: boolean;
  "is_active_on_text_post_app"?: boolean;
  "strong_id__"?: string;
  "profile_grid_display_type"?: string;
  "id"?: string;
  "username"?: string;
  "is_verified"?: boolean;
  "profile_pic_id"?: string;
  "profile_pic_url"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
});

export type GetV1InstagramUserTaggedPostsParams = {
  "user_id": string;
  "cursor"?: string;
};

export type GetV1InstagramUserTaggedPostsResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "posts"?: Array<{
  "pk"?: string;
  "code"?: string;
  "media_type"?: number;
  "caption"?: {
  "pk"?: string;
  "text"?: string;
  [key: string]: unknown;
};
  "comment_count"?: number;
  "like_count"?: number;
  "view_count"?: unknown;
  "user"?: {
  "pk"?: string;
  "id"?: string;
  "username"?: string;
  [key: string]: unknown;
};
  "url"?: string;
  [key: string]: unknown;
}>;
  "cursor"?: string;
  "has_more"?: boolean;
  [key: string]: unknown;
};

export type GetV1InstagramUserReelsParams = {
  "user_id"?: string;
  "handle"?: string;
  "max_id"?: string;
  "trim"?: boolean;
};

export type GetV1InstagramUserReelsResponse = ({
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "items"?: Array<{
  "media"?: {
  "taken_at"?: number;
  "created_at"?: string;
  "pk"?: string;
  "id"?: string;
  "fbid"?: string;
  "device_timestamp"?: number;
  "caption_is_edited"?: boolean;
  "strong_id__"?: string;
  "deleted_reason"?: number;
  "has_shared_to_fb"?: number;
  "has_delayed_metadata"?: boolean;
  "mezql_token"?: string;
  "share_count_disabled"?: boolean;
  "is_visual_reply_commenter_notice_enabled"?: boolean;
  "like_and_view_counts_disabled"?: boolean;
  "is_post_live_clips_media"?: boolean;
  "logging_info_token"?: string;
  "comment_threading_enabled"?: boolean;
  "is_unified_video"?: boolean;
  "commerciality_status"?: string;
  "client_cache_key"?: string;
  "integrity_review_decision"?: string;
  "should_request_ads"?: boolean;
  "is_reshare_of_text_post_app_media_in_ig"?: boolean;
  "has_privately_liked"?: boolean;
  "filter_type"?: number;
  "photo_of_you"?: boolean;
  "can_see_insights_as_brand"?: boolean;
  "media_type"?: number;
  "code"?: string;
  "caption"?: unknown;
  "sharing_friction_info"?: {
  "bloks_app_url"?: unknown;
  "should_have_sharing_friction"?: boolean;
  "sharing_friction_payload"?: unknown;
  [key: string]: unknown;
};
  "timeline_pinned_user_ids"?: Array<unknown>;
  "play_count"?: number;
  "has_views_fetching"?: boolean;
  "ig_play_count"?: number;
  "creator_viewer_insights"?: Array<unknown>;
  "display_uri"?: string;
  "fb_user_tags"?: {
  "in"?: Array<unknown>;
  [key: string]: unknown;
};
  "coauthor_producers"?: Array<unknown>;
  "coauthor_producer_can_see_organic_insights"?: boolean;
  "invited_coauthor_producers"?: Array<unknown>;
  "is_in_profile_grid"?: boolean;
  "profile_grid_control_enabled"?: boolean;
  "media_cropping_info"?: {
  "square_crop"?: {
  "crop_left"?: number;
  "crop_right"?: number;
  "crop_top"?: number;
  "crop_bottom"?: number;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "user"?: {
  "fbid_v2"?: string;
  "feed_post_reshare_disabled"?: boolean;
  "full_name"?: string;
  "id"?: string;
  "is_private"?: boolean;
  "is_unpublished"?: boolean;
  "pk"?: string;
  "pk_id"?: string;
  "show_account_transparency_details"?: boolean;
  "strong_id__"?: string;
  "third_party_downloads_enabled"?: number;
  "username"?: string;
  "account_type"?: number;
  "account_badges"?: Array<unknown>;
  "fan_club_info"?: {
  "autosave_to_exclusive_highlight"?: unknown;
  "connected_member_count"?: unknown;
  "fan_club_id"?: unknown;
  "fan_club_name"?: unknown;
  "has_created_ssc"?: unknown;
  "has_enough_subscribers_for_ssc"?: unknown;
  "is_fan_club_gifting_eligible"?: unknown;
  "is_fan_club_referral_eligible"?: unknown;
  "is_free_trial_eligible"?: unknown;
  "largest_public_bc_id"?: unknown;
  "subscriber_count"?: unknown;
  "fan_consideration_page_revamp_eligiblity"?: unknown;
  [key: string]: unknown;
};
  "has_anonymous_profile_picture"?: boolean;
  "hd_profile_pic_url_info"?: {
  "height"?: number;
  "url"?: string;
  "width"?: number;
  [key: string]: unknown;
};
  "hd_profile_pic_versions"?: Array<{
  "height"?: number;
  "url"?: string;
  "width"?: number;
  [key: string]: unknown;
}>;
  "is_verified"?: boolean;
  "profile_pic_id"?: string;
  "profile_pic_url"?: string;
  "transparency_product_enabled"?: boolean;
  "is_embeds_disabled"?: boolean;
  [key: string]: unknown;
};
  "owner"?: {
  "fbid_v2"?: string;
  "feed_post_reshare_disabled"?: boolean;
  "full_name"?: string;
  "id"?: string;
  "is_private"?: boolean;
  "is_unpublished"?: boolean;
  "pk"?: string;
  "pk_id"?: string;
  "show_account_transparency_details"?: boolean;
  "strong_id__"?: string;
  "third_party_downloads_enabled"?: number;
  "username"?: string;
  "account_type"?: number;
  "account_badges"?: Array<unknown>;
  "hd_profile_pic_url_info"?: {
  "height"?: number;
  "url"?: string;
  "width"?: number;
  [key: string]: unknown;
};
  "hd_profile_pic_versions"?: Array<{
  "height"?: number;
  "url"?: string;
  "width"?: number;
  [key: string]: unknown;
}>;
  "is_verified"?: boolean;
  "profile_pic_id"?: string;
  "profile_pic_url"?: string;
  "transparency_product_enabled"?: boolean;
  "is_embeds_disabled"?: boolean;
  [key: string]: unknown;
};
  "image_versions2"?: {
  "candidates"?: Array<{
  "width"?: number;
  "height"?: number;
  "url"?: string;
  [key: string]: unknown;
}>;
  "additional_candidates"?: {
  "igtv_first_frame"?: {
  "width"?: number;
  "height"?: number;
  "url"?: string;
  [key: string]: unknown;
};
  "first_frame"?: {
  "width"?: number;
  "height"?: number;
  "url"?: string;
  [key: string]: unknown;
};
  "smart_frame"?: unknown;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "original_width"?: number;
  "original_height"?: number;
  "is_artist_pick"?: boolean;
  "enable_media_notes_production"?: boolean;
  "product_type"?: string;
  "is_paid_partnership"?: boolean;
  "music_metadata"?: unknown;
  "organic_tracking_token"?: string;
  "is_third_party_downloads_eligible"?: boolean;
  "ig_media_sharing_disabled"?: boolean;
  "are_remixes_crosspostable"?: boolean;
  "boost_unavailable_identifier"?: unknown;
  "boost_unavailable_reason"?: unknown;
  "boost_unavailable_reason_v2"?: Array<unknown>;
  "subscribe_cta_visible"?: boolean;
  "is_cutout_sticker_allowed"?: boolean;
  "gen_ai_detection_method"?: {
  "detection_method"?: string;
  [key: string]: unknown;
};
  "fb_aggregated_like_count"?: number;
  "fb_aggregated_comment_count"?: number;
  "has_high_risk_gen_ai_inform_treatment"?: boolean;
  "open_carousel_show_follow_button"?: boolean;
  "is_tagged_media_shared_to_viewer_profile_grid"?: boolean;
  "should_show_author_pog_for_tagged_media_shared_to_profile_grid"?: boolean;
  "is_eligible_for_media_note_recs_nux"?: boolean;
  "is_social_ufi_disabled"?: boolean;
  "is_eligible_for_meta_ai_share"?: boolean;
  "meta_ai_suggested_prompts"?: Array<unknown>;
  "can_reply"?: boolean;
  "is_eligible_content_for_post_roll_ad"?: boolean;
  "can_view_more_preview_comments"?: boolean;
  "preview_comments"?: Array<unknown>;
  "comment_count"?: number;
  "hide_view_all_comment_entrypoint"?: boolean;
  "is_comments_gif_composer_enabled"?: boolean;
  "comment_inform_treatment"?: {
  "action_type"?: unknown;
  "should_have_inform_treatment"?: boolean;
  "text"?: string;
  "url"?: unknown;
  [key: string]: unknown;
};
  "has_liked"?: boolean;
  "like_count"?: number;
  "video_sticker_locales"?: Array<unknown>;
  "is_dash_eligible"?: number;
  "number_of_qualities"?: number;
  "video_versions"?: Array<{
  "height"?: number;
  "type"?: number;
  "url"?: string;
  "width"?: number;
  [key: string]: unknown;
}>;
  "video_duration"?: number;
  "has_audio"?: boolean;
  "clips_tab_pinned_user_ids"?: Array<unknown>;
  "clips_metadata"?: {
  "breaking_content_info"?: unknown;
  "breaking_creator_info"?: unknown;
  "clips_creation_entry_point"?: string;
  "featured_label"?: unknown;
  "is_public_chat_welcome_video"?: boolean;
  "is_shared_to_fb"?: boolean;
  "professional_clips_upsell_type"?: number;
  "reels_on_the_rise_info"?: unknown;
  "show_tips"?: unknown;
  "achievements_info"?: {
  "num_earned_achievements"?: unknown;
  "show_achievements"?: boolean;
  [key: string]: unknown;
};
  "additional_audio_info"?: {
  "additional_audio_username"?: unknown;
  "audio_reattribution_info"?: {
  "should_allow_restore"?: boolean;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "asset_recommendation_info"?: unknown;
  "audio_ranking_info"?: {
  "best_audio_cluster_id"?: string;
  [key: string]: unknown;
};
  "audio_type"?: string;
  "branded_content_tag_info"?: {
  "can_add_tag"?: boolean;
  [key: string]: unknown;
};
  "challenge_info"?: unknown;
  "content_appreciation_info"?: {
  "enabled"?: boolean;
  "entry_point_container"?: unknown;
  [key: string]: unknown;
};
  "contextual_highlight_info"?: unknown;
  "cutout_sticker_info"?: Array<unknown>;
  "disable_use_in_clips_client_cache"?: boolean;
  "external_media_info"?: unknown;
  "is_fan_club_promo_video"?: unknown;
  "merchandising_pill_info"?: unknown;
  "music_canonical_id"?: string;
  "music_info"?: unknown;
  "nux_info"?: unknown;
  "original_sound_info"?: {
  "allow_creator_to_rename"?: boolean;
  "audio_asset_id"?: string;
  "attributed_custom_audio_asset_id"?: unknown;
  "can_remix_be_shared_to_fb"?: boolean;
  "can_remix_be_shared_to_fb_expansion"?: boolean;
  "duration_in_ms"?: number;
  "formatted_clips_media_count"?: unknown;
  "hide_remixing"?: boolean;
  "ig_artist"?: {
  "pk"?: string;
  "pk_id"?: string;
  "id"?: string;
  "username"?: string;
  "full_name"?: string;
  "is_private"?: boolean;
  "strong_id__"?: string;
  "is_verified"?: boolean;
  "profile_pic_id"?: string;
  "profile_pic_url"?: string;
  [key: string]: unknown;
};
  "is_audio_automatically_attributed"?: boolean;
  "is_eligible_for_audio_effects"?: boolean;
  "is_eligible_for_vinyl_sticker"?: boolean;
  "is_explicit"?: boolean;
  "is_original_audio_download_eligible"?: boolean;
  "is_reuse_disabled"?: boolean;
  "is_xpost_from_fb"?: boolean;
  "music_canonical_id"?: unknown;
  "oa_owner_is_music_artist"?: boolean;
  "original_audio_subtype"?: string;
  "original_audio_title"?: string;
  "original_media_id"?: string;
  "progressive_download_url"?: string;
  "should_mute_audio"?: boolean;
  "time_created"?: number;
  "trend_rank"?: unknown;
  "previous_trend_rank"?: unknown;
  "overlap_duration_in_ms"?: unknown;
  "audio_asset_start_time_in_ms"?: unknown;
  "audio_filter_infos"?: Array<unknown>;
  "audio_parts"?: Array<unknown>;
  "audio_parts_by_filter"?: Array<unknown>;
  "consumption_info"?: {
  "display_media_id"?: unknown;
  "is_bookmarked"?: boolean;
  "is_trending_in_clips"?: boolean;
  "should_mute_audio_reason"?: string;
  "should_mute_audio_reason_type"?: unknown;
  [key: string]: unknown;
};
  "xpost_fb_creator_info"?: unknown;
  "fb_downstream_use_xpost_metadata"?: unknown;
  [key: string]: unknown;
};
  "originality_info"?: unknown;
  "reusable_text_attribute_string"?: string;
  "shopping_info"?: unknown;
  "show_achievements"?: boolean;
  "template_info"?: unknown;
  "viewer_interaction_settings"?: unknown;
  [key: string]: unknown;
};
  "can_viewer_save"?: boolean;
  "can_viewer_reshare"?: boolean;
  "shop_routing_user_id"?: unknown;
  "is_organic_product_tagging_eligible"?: boolean;
  "igbio_product"?: unknown;
  "product_suggestions"?: Array<unknown>;
  "commerce_integrity_review_decision"?: string;
  "view_state_item_type"?: number;
  "is_reuse_allowed"?: boolean;
  "has_more_comments"?: boolean;
  "max_num_visible_preview_comments"?: number;
  "explore_hide_comments"?: boolean;
  "is_open_to_public_submission"?: boolean;
  "url"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
}>;
  "paging_info"?: {
  "max_id"?: string;
  "more_available"?: boolean;
  [key: string]: unknown;
};
  "status"?: string;
  [key: string]: unknown;
}) | ({
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "items"?: Array<{
  "id"?: string;
  "code"?: string;
  "taken_at"?: number;
  "created_at"?: string;
  "caption"?: {
  "bit_flags"?: number;
  "created_at"?: number;
  "created_at_utc"?: number;
  "did_report_as_spam"?: boolean;
  "is_ranked_comment"?: boolean;
  "pk"?: string;
  "share_enabled"?: boolean;
  "content_type"?: string;
  "media_id"?: string;
  "status"?: string;
  "type"?: number;
  "user_id"?: string;
  "strong_id__"?: string;
  "text"?: string;
  "user"?: {
  "pk"?: string;
  "pk_id"?: string;
  "id"?: string;
  "full_name"?: string;
  "is_private"?: boolean;
  "is_unpublished"?: boolean;
  "strong_id__"?: string;
  "fbid_v2"?: string;
  "username"?: string;
  "is_verified"?: boolean;
  "profile_pic_id"?: string;
  "profile_pic_url"?: string;
  [key: string]: unknown;
};
  "is_covered"?: boolean;
  "private_reply_status"?: number;
  [key: string]: unknown;
};
  "play_count"?: number;
  "ig_play_count"?: number;
  "comment_count"?: number;
  "like_count"?: number;
  "display_uri"?: string;
  "user"?: {
  "fbid_v2"?: string;
  "feed_post_reshare_disabled"?: boolean;
  "full_name"?: string;
  "id"?: string;
  "is_private"?: boolean;
  "is_unpublished"?: boolean;
  "pk"?: string;
  "pk_id"?: string;
  "show_account_transparency_details"?: boolean;
  "strong_id__"?: string;
  "third_party_downloads_enabled"?: number;
  "account_type"?: number;
  "account_badges"?: Array<unknown>;
  "fan_club_info"?: {
  "autosave_to_exclusive_highlight"?: unknown;
  "connected_member_count"?: unknown;
  "fan_club_id"?: unknown;
  "fan_club_name"?: unknown;
  "has_created_ssc"?: unknown;
  "has_enough_subscribers_for_ssc"?: unknown;
  "is_fan_club_gifting_eligible"?: unknown;
  "is_fan_club_referral_eligible"?: unknown;
  "is_free_trial_eligible"?: unknown;
  "largest_public_bc_id"?: unknown;
  "subscriber_count"?: unknown;
  "fan_consideration_page_revamp_eligiblity"?: unknown;
  [key: string]: unknown;
};
  "has_anonymous_profile_picture"?: boolean;
  "hd_profile_pic_url_info"?: {
  "height"?: number;
  "url"?: string;
  "width"?: number;
  [key: string]: unknown;
};
  "hd_profile_pic_versions"?: Array<{
  "height"?: number;
  "url"?: string;
  "width"?: number;
  [key: string]: unknown;
}>;
  "is_verified"?: boolean;
  "profile_pic_id"?: string;
  "profile_pic_url"?: string;
  "transparency_product_enabled"?: boolean;
  "username"?: string;
  "is_embeds_disabled"?: boolean;
  "eligible_for_text_app_activation_badge"?: boolean;
  [key: string]: unknown;
};
  "owner"?: {
  "fbid_v2"?: string;
  "feed_post_reshare_disabled"?: boolean;
  "full_name"?: string;
  "id"?: string;
  "is_private"?: boolean;
  "is_unpublished"?: boolean;
  "pk"?: string;
  "pk_id"?: string;
  "show_account_transparency_details"?: boolean;
  "strong_id__"?: string;
  "third_party_downloads_enabled"?: number;
  "account_type"?: number;
  "account_badges"?: Array<unknown>;
  "fan_club_info"?: {
  "autosave_to_exclusive_highlight"?: unknown;
  "connected_member_count"?: unknown;
  "fan_club_id"?: unknown;
  "fan_club_name"?: unknown;
  "has_created_ssc"?: unknown;
  "has_enough_subscribers_for_ssc"?: unknown;
  "is_fan_club_gifting_eligible"?: unknown;
  "is_fan_club_referral_eligible"?: unknown;
  "is_free_trial_eligible"?: unknown;
  "largest_public_bc_id"?: unknown;
  "subscriber_count"?: unknown;
  "fan_consideration_page_revamp_eligiblity"?: unknown;
  [key: string]: unknown;
};
  "has_anonymous_profile_picture"?: boolean;
  "hd_profile_pic_url_info"?: {
  "height"?: number;
  "url"?: string;
  "width"?: number;
  [key: string]: unknown;
};
  "hd_profile_pic_versions"?: Array<{
  "height"?: number;
  "url"?: string;
  "width"?: number;
  [key: string]: unknown;
}>;
  "is_verified"?: boolean;
  "profile_pic_id"?: string;
  "profile_pic_url"?: string;
  "transparency_product_enabled"?: boolean;
  "username"?: string;
  "is_embeds_disabled"?: boolean;
  "eligible_for_text_app_activation_badge"?: boolean;
  [key: string]: unknown;
};
  "image_versions2"?: {
  "additional_candidates"?: {
  "first_frame"?: {
  "height"?: number;
  "url"?: string;
  "width"?: number;
  [key: string]: unknown;
};
  "igtv_first_frame"?: {
  "height"?: number;
  "url"?: string;
  "width"?: number;
  [key: string]: unknown;
};
  "smart_frame"?: {
  "height"?: number;
  "url"?: string;
  "width"?: number;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "candidates"?: Array<{
  "height"?: number;
  "url"?: string;
  "width"?: number;
  [key: string]: unknown;
}>;
  "scrubber_spritesheet_info_candidates"?: {
  "default"?: {
  "file_size_kb"?: number;
  "max_thumbnails_per_sprite"?: number;
  "rendered_width"?: number;
  "sprite_height"?: number;
  "sprite_urls"?: Array<string>;
  "sprite_width"?: number;
  "thumbnail_duration"?: number;
  "thumbnail_height"?: number;
  "thumbnail_width"?: number;
  "thumbnails_per_row"?: number;
  "total_thumbnail_num_per_sprite"?: number;
  "video_length"?: number;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "url"?: string;
  [key: string]: unknown;
}>;
  "max_id"?: string;
  [key: string]: unknown;
});

export type GetV1InstagramPostParams = {
  "url": string;
  "region"?: string;
  "trim"?: boolean;
  "download_media"?: boolean;
  "include_play_count"?: boolean;
  "cache_max_age"?: "1d" | "3d" | "7d" | "14d" | "30d";
};

export type GetV1InstagramPostResponse = ({
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "data"?: {
  "xdt_shortcode_media"?: {
  "__typename"?: string;
  "__isXDTGraphMediaInterface"?: string;
  "id"?: string;
  "shortcode"?: string;
  "thumbnail_src"?: string;
  "dimensions"?: {
  "height"?: number;
  "width"?: number;
  [key: string]: unknown;
};
  "gating_info"?: unknown;
  "fact_check_overall_rating"?: unknown;
  "fact_check_information"?: unknown;
  "sensitivity_friction_info"?: unknown;
  "sharing_friction_info"?: {
  "should_have_sharing_friction"?: boolean;
  "bloks_app_url"?: unknown;
  [key: string]: unknown;
};
  "media_overlay_info"?: unknown;
  "media_preview"?: string;
  "display_url"?: string;
  "display_resources"?: Array<{
  "src"?: string;
  "config_width"?: number;
  "config_height"?: number;
  [key: string]: unknown;
}>;
  "accessibility_caption"?: unknown;
  "has_audio"?: boolean;
  "video_url"?: string;
  "video_view_count"?: number;
  "video_play_count"?: number;
  "encoding_status"?: unknown;
  "is_published"?: boolean;
  "product_type"?: string;
  "title"?: string;
  "video_duration"?: number;
  "clips_music_attribution_info"?: {
  "artist_name"?: string;
  "song_name"?: string;
  "uses_original_audio"?: boolean;
  "should_mute_audio"?: boolean;
  "should_mute_audio_reason"?: string;
  "audio_id"?: string;
  [key: string]: unknown;
};
  "is_video"?: boolean;
  "tracking_token"?: string;
  "upcoming_event"?: unknown;
  "edge_media_to_tagged_user"?: {
  "edges"?: Array<unknown>;
  [key: string]: unknown;
};
  "owner"?: {
  "id"?: string;
  "username"?: string;
  "is_verified"?: boolean;
  "profile_pic_url"?: string;
  "blocked_by_viewer"?: boolean;
  "restricted_by_viewer"?: unknown;
  "followed_by_viewer"?: boolean;
  "full_name"?: string;
  "has_blocked_viewer"?: boolean;
  "is_embeds_disabled"?: boolean;
  "is_private"?: boolean;
  "is_unpublished"?: boolean;
  "requested_by_viewer"?: boolean;
  "pass_tiering_recommendation"?: boolean;
  "edge_owner_to_timeline_media"?: {
  "count"?: number;
  [key: string]: unknown;
};
  "edge_followed_by"?: {
  "count"?: number;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "edge_media_to_caption"?: {
  "edges"?: Array<{
  "node"?: {
  "created_at"?: string;
  "text"?: string;
  "id"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  "can_see_insights_as_brand"?: boolean;
  "caption_is_edited"?: boolean;
  "has_ranked_comments"?: boolean;
  "like_and_view_counts_disabled"?: boolean;
  "edge_media_to_parent_comment"?: {
  "count"?: number;
  "page_info"?: {
  "has_next_page"?: boolean;
  "end_cursor"?: string;
  [key: string]: unknown;
};
  "edges"?: Array<{
  "node"?: {
  "id"?: string;
  "text"?: string;
  "created_at"?: number;
  "did_report_as_spam"?: boolean;
  "owner"?: {
  "id"?: string;
  "is_verified"?: boolean;
  "profile_pic_url"?: string;
  "username"?: string;
  [key: string]: unknown;
};
  "viewer_has_liked"?: boolean;
  "edge_liked_by"?: {
  "count"?: number;
  [key: string]: unknown;
};
  "is_restricted_pending"?: boolean;
  "edge_threaded_comments"?: {
  "count"?: number;
  "page_info"?: {
  "has_next_page"?: boolean;
  "end_cursor"?: unknown;
  [key: string]: unknown;
};
  "edges"?: Array<unknown>;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  "edge_media_to_hoisted_comment"?: {
  "edges"?: Array<unknown>;
  [key: string]: unknown;
};
  "edge_media_preview_comment"?: {
  "count"?: number;
  "edges"?: Array<{
  "node"?: {
  "id"?: string;
  "text"?: string;
  "created_at"?: number;
  "did_report_as_spam"?: boolean;
  "owner"?: {
  "id"?: string;
  "is_verified"?: boolean;
  "profile_pic_url"?: string;
  "username"?: string;
  [key: string]: unknown;
};
  "viewer_has_liked"?: boolean;
  "edge_liked_by"?: {
  "count"?: number;
  [key: string]: unknown;
};
  "is_restricted_pending"?: boolean;
  [key: string]: unknown;
};
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  "comments_disabled"?: boolean;
  "commenting_disabled_for_viewer"?: boolean;
  "created_at"?: string;
  "taken_at_timestamp"?: number;
  "edge_media_preview_like"?: {
  "count"?: number;
  "edges"?: Array<unknown>;
  [key: string]: unknown;
};
  "edge_media_to_sponsor_user"?: {
  "edges"?: Array<unknown>;
  [key: string]: unknown;
};
  "is_affiliate"?: boolean;
  "is_paid_partnership"?: boolean;
  "location"?: unknown;
  "nft_asset_info"?: unknown;
  "viewer_has_liked"?: boolean;
  "viewer_has_saved"?: boolean;
  "viewer_has_saved_to_collection"?: boolean;
  "viewer_in_photo_of_you"?: boolean;
  "viewer_can_reshare"?: boolean;
  "is_ad"?: boolean;
  "edge_web_media_to_related_media"?: {
  "edges"?: Array<unknown>;
  [key: string]: unknown;
};
  "coauthor_producers"?: Array<unknown>;
  "pinned_for_users"?: Array<unknown>;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "extensions"?: {
  "is_final"?: boolean;
  [key: string]: unknown;
};
  "status"?: string;
  [key: string]: unknown;
}) | ({
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "data"?: {
  "xdt_shortcode_media"?: {
  "id"?: string;
  "shortcode"?: string;
  "__typename"?: string;
  "thumbnail_src"?: string;
  "display_url"?: string;
  "video_url"?: string;
  "has_audio"?: boolean;
  "accessibility_caption"?: unknown;
  "video_view_count"?: number;
  "video_play_count"?: number;
  "product_type"?: string;
  "video_duration"?: number;
  "clips_music_attribution_info"?: {
  "artist_name"?: string;
  "song_name"?: string;
  "uses_original_audio"?: boolean;
  "should_mute_audio"?: boolean;
  "should_mute_audio_reason"?: string;
  "audio_id"?: string;
  [key: string]: unknown;
};
  "is_video"?: boolean;
  "owner"?: {
  "id"?: string;
  "username"?: string;
  "is_verified"?: boolean;
  "profile_pic_url"?: string;
  "blocked_by_viewer"?: boolean;
  "restricted_by_viewer"?: unknown;
  "followed_by_viewer"?: boolean;
  "full_name"?: string;
  "has_blocked_viewer"?: boolean;
  "is_embeds_disabled"?: boolean;
  "is_private"?: boolean;
  "is_unpublished"?: boolean;
  "requested_by_viewer"?: boolean;
  "pass_tiering_recommendation"?: boolean;
  "edge_owner_to_timeline_media"?: {
  "count"?: number;
  [key: string]: unknown;
};
  "edge_followed_by"?: {
  "count"?: number;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "edge_media_to_caption"?: {
  "edges"?: Array<{
  "node"?: {
  "created_at"?: string;
  "text"?: string;
  "id"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  "edge_media_to_parent_comment"?: {
  "count"?: number;
  "page_info"?: {
  "has_next_page"?: boolean;
  "end_cursor"?: string;
  [key: string]: unknown;
};
  "edges"?: Array<{
  "node"?: {
  "id"?: string;
  "text"?: string;
  "created_at"?: number;
  "did_report_as_spam"?: boolean;
  "owner"?: {
  "id"?: string;
  "is_verified"?: boolean;
  "profile_pic_url"?: string;
  "username"?: string;
  [key: string]: unknown;
};
  "viewer_has_liked"?: boolean;
  "edge_liked_by"?: {
  "count"?: number;
  [key: string]: unknown;
};
  "is_restricted_pending"?: boolean;
  "edge_threaded_comments"?: {
  "count"?: number;
  "page_info"?: {
  "has_next_page"?: boolean;
  "end_cursor"?: unknown;
  [key: string]: unknown;
};
  "edges"?: Array<unknown>;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  "edge_media_preview_comment"?: {
  "count"?: number;
  "edges"?: Array<{
  "node"?: {
  "id"?: string;
  "text"?: string;
  "created_at"?: number;
  "did_report_as_spam"?: boolean;
  "owner"?: {
  "id"?: string;
  "is_verified"?: boolean;
  "profile_pic_url"?: string;
  "username"?: string;
  [key: string]: unknown;
};
  "viewer_has_liked"?: boolean;
  "edge_liked_by"?: {
  "count"?: number;
  [key: string]: unknown;
};
  "is_restricted_pending"?: boolean;
  [key: string]: unknown;
};
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  "taken_at_timestamp"?: number;
  "is_ad"?: boolean;
  "edge_media_preview_like"?: {
  "count"?: number;
  "edges"?: Array<unknown>;
  [key: string]: unknown;
};
  "is_affiliate"?: boolean;
  "is_paid_partnership"?: boolean;
  "location"?: unknown;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  [key: string]: unknown;
});

export type GetV2InstagramMediaTranscriptParams = {
  "url": string;
  "cache_max_age"?: "1d" | "3d" | "7d" | "14d" | "30d";
};

export type GetV2InstagramMediaTranscriptResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "transcripts"?: Array<{
  "id"?: string;
  "shortcode"?: string;
  "text"?: string;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};

export type GetV1InstagramSearchParams = {
  "query": string;
};

export type GetV1InstagramSearchResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "data"?: {
  "query"?: string;
  "users"?: Array<{
  "position"?: number;
  "id"?: string;
  "username"?: string;
  "full_name"?: string;
  "is_verified"?: boolean;
  "profile_pic_url"?: string;
  [key: string]: unknown;
}>;
  "hashtags"?: Array<{
  "position"?: number;
  "id"?: string;
  "name"?: string;
  "media_count"?: number;
  "search_result_subtitle"?: unknown;
  [key: string]: unknown;
}>;
  "places"?: Array<{
  "position"?: number;
  "id"?: string;
  "name"?: string;
  "title"?: string;
  "subtitle"?: string;
  "facebook_places_id"?: string;
  [key: string]: unknown;
}>;
  "keywords"?: Array<unknown>;
  "rank_token"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
};

export type GetV1InstagramSearchPopularParams = {
  "query": string;
  "cursor"?: string;
};

export type GetV1InstagramSearchPopularResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "query"?: string;
  "title"?: string;
  "total_media_count"?: number;
  "description"?: {
  "plain_text"?: string;
  "source_uris"?: Array<string>;
  "linked_terms"?: Array<unknown>;
  [key: string]: unknown;
};
  "suggested_terms"?: Array<string>;
  "posts"?: Array<{
  "id"?: string;
  "shortcode"?: string;
  "url"?: string;
  "type"?: string;
  "caption"?: string;
  "display_url"?: string;
  "video_url"?: string;
  "play_count"?: number;
  "owner"?: {
  "id"?: string;
  "username"?: string;
  "is_verified"?: boolean;
  "profile_pic_url"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
}>;
  "cursor"?: string;
  "has_more"?: boolean;
  [key: string]: unknown;
};

export type GetV1InstagramSearchHashtagParams = {
  "hashtag": string;
  "date_posted"?: "last-hour" | "last-day" | "last-week" | "last-month" | "last-year";
  "media_type"?: "all" | "reels";
  "cursor"?: string;
};

export type GetV1InstagramSearchHashtagResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "hashtag"?: string;
  "media_type"?: string;
  "posts"?: Array<({
  "id"?: string;
  "__typename"?: string;
  "shortcode"?: string;
  "url"?: string;
  "caption"?: string;
  "thumbnail_src"?: string;
  "display_url"?: string;
  "video_url"?: string;
  "has_audio"?: boolean;
  "accessibility_caption"?: unknown;
  "product_type"?: string;
  "video_duration"?: number;
  "clips_music_attribution_info"?: {
  "artist_name"?: string;
  "song_name"?: string;
  "uses_original_audio"?: boolean;
  "should_mute_audio"?: boolean;
  "should_mute_audio_reason"?: string;
  "audio_id"?: string;
  [key: string]: unknown;
};
  "is_video"?: boolean;
  "owner"?: {
  "id"?: string;
  "username"?: string;
  "is_verified"?: boolean;
  "profile_pic_url"?: string;
  "full_name"?: string;
  "is_private"?: boolean;
  "is_unpublished"?: boolean;
  "follower_count"?: number;
  "post_count"?: number;
  [key: string]: unknown;
};
  "taken_at"?: string;
  "is_ad"?: boolean;
  "like_count"?: number;
  "is_affiliate"?: boolean;
  "is_paid_partnership"?: boolean;
  "location"?: unknown;
  "comment_count"?: number;
  "comments"?: Array<{
  "id"?: string;
  "text"?: string;
  "owner"?: {
  "id"?: string;
  "is_verified"?: boolean;
  "profile_pic_url"?: string;
  "username"?: string;
  [key: string]: unknown;
};
  "like_count"?: number;
  "created_at"?: string;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
}) | ({
  "id"?: string;
  "__typename"?: string;
  "shortcode"?: string;
  "url"?: string;
  "caption"?: string;
  "thumbnail_src"?: string;
  "display_url"?: string;
  "video_url"?: string;
  "has_audio"?: boolean;
  "accessibility_caption"?: unknown;
  "product_type"?: string;
  "video_duration"?: number;
  "clips_music_attribution_info"?: {
  "artist_name"?: string;
  "song_name"?: string;
  "uses_original_audio"?: boolean;
  "should_mute_audio"?: boolean;
  "should_mute_audio_reason"?: string;
  "audio_id"?: string;
  [key: string]: unknown;
};
  "is_video"?: boolean;
  "owner"?: {
  "id"?: string;
  "username"?: string;
  "is_verified"?: boolean;
  "profile_pic_url"?: string;
  "full_name"?: string;
  "is_private"?: boolean;
  "is_unpublished"?: boolean;
  "follower_count"?: number;
  "post_count"?: number;
  [key: string]: unknown;
};
  "taken_at"?: string;
  "is_ad"?: boolean;
  "like_count"?: number;
  "is_affiliate"?: boolean;
  "is_paid_partnership"?: boolean;
  "location"?: unknown;
  "comment_count"?: number;
  "comments"?: Array<unknown>;
  [key: string]: unknown;
})>;
  "cursor"?: string;
  [key: string]: unknown;
};

export type GetV1InstagramSearchProfilesParams = {
  "query": string;
  "cursor"?: string;
};

export type GetV1InstagramSearchProfilesResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "query"?: string;
  "profiles"?: Array<{
  "id"?: string;
  "username"?: string;
  "full_name"?: string;
  "biography"?: string;
  "bio_links"?: Array<{
  "title"?: string;
  "lynx_url"?: string;
  "url"?: string;
  "link_type"?: string;
  [key: string]: unknown;
}>;
  "external_url"?: string;
  "is_private"?: boolean;
  "is_verified"?: boolean;
  "is_business_account"?: boolean;
  "is_professional_account"?: boolean;
  "category_name"?: string;
  "profile_pic_url"?: string;
  "follower_count"?: number;
  "following_count"?: number;
  "media_count"?: number;
  "url"?: string;
  "matched_from"?: string;
  "google_title"?: string;
  "google_description"?: string;
  [key: string]: unknown;
}>;
  "cursor"?: string;
  [key: string]: unknown;
};

export type GetV2InstagramReelsSearchParams = {
  "query": string;
  "date_posted"?: "last-week" | "last-month" | "last-year";
  "page"?: number;
};

export type GetV2InstagramReelsSearchResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "reels"?: Array<({
  "id"?: string;
  "__typename"?: string;
  "shortcode"?: string;
  "url"?: string;
  "caption"?: string;
  "thumbnail_src"?: string;
  "display_url"?: string;
  "video_url"?: string;
  "has_audio"?: boolean;
  "accessibility_caption"?: unknown;
  "product_type"?: string;
  "video_duration"?: number;
  "clips_music_attribution_info"?: {
  "artist_name"?: string;
  "song_name"?: string;
  "uses_original_audio"?: boolean;
  "should_mute_audio"?: boolean;
  "should_mute_audio_reason"?: string;
  "audio_id"?: string;
  [key: string]: unknown;
};
  "is_video"?: boolean;
  "owner"?: {
  "id"?: string;
  "username"?: string;
  "is_verified"?: boolean;
  "profile_pic_url"?: string;
  "full_name"?: string;
  "is_private"?: boolean;
  "is_unpublished"?: boolean;
  "follower_count"?: number;
  "post_count"?: number;
  [key: string]: unknown;
};
  "taken_at"?: string;
  "is_ad"?: boolean;
  "like_count"?: number;
  "is_affiliate"?: boolean;
  "is_paid_partnership"?: boolean;
  "location"?: {
  "id"?: string;
  "has_public_page"?: boolean;
  "name"?: string;
  "slug"?: string;
  "address_json"?: string;
  [key: string]: unknown;
};
  "comment_count"?: number;
  "comments"?: Array<{
  "id"?: string;
  "text"?: string;
  "owner"?: {
  "id"?: string;
  "is_verified"?: boolean;
  "profile_pic_url"?: string;
  "username"?: string;
  [key: string]: unknown;
};
  "like_count"?: number;
  "created_at"?: string;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
}) | ({
  "id"?: string;
  "__typename"?: string;
  "shortcode"?: string;
  "url"?: string;
  "caption"?: string;
  "thumbnail_src"?: string;
  "display_url"?: string;
  "video_url"?: string;
  "has_audio"?: boolean;
  "accessibility_caption"?: unknown;
  "product_type"?: string;
  "video_duration"?: number;
  "clips_music_attribution_info"?: {
  "artist_name"?: string;
  "song_name"?: string;
  "uses_original_audio"?: boolean;
  "should_mute_audio"?: boolean;
  "should_mute_audio_reason"?: string;
  "audio_id"?: string;
  [key: string]: unknown;
};
  "is_video"?: boolean;
  "owner"?: {
  "id"?: string;
  "username"?: string;
  "is_verified"?: boolean;
  "profile_pic_url"?: string;
  "full_name"?: string;
  "is_private"?: boolean;
  "is_unpublished"?: boolean;
  "follower_count"?: number;
  "post_count"?: number;
  [key: string]: unknown;
};
  "taken_at"?: string;
  "is_ad"?: boolean;
  "like_count"?: number;
  "is_affiliate"?: boolean;
  "is_paid_partnership"?: boolean;
  "location"?: unknown;
  "comment_count"?: number;
  "comments"?: Array<{
  "id"?: string;
  "text"?: string;
  "owner"?: {
  "id"?: string;
  "is_verified"?: boolean;
  "profile_pic_url"?: string;
  "username"?: string;
  [key: string]: unknown;
};
  "like_count"?: number;
  "created_at"?: string;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
})>;
  [key: string]: unknown;
};

export type GetV1InstagramAudioReelsParams = {
  "audio_id": string;
  "cursor"?: string;
};

export type GetV1InstagramAudioReelsResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "reels"?: Array<({
  "gen_ai_chat_with_ai_cta_info"?: unknown;
  "collaborator_edit_eligibility"?: boolean;
  "number_of_qualities"?: number;
  "related_ads_pivots_media_info"?: string;
  "is_artist_pick"?: boolean;
  "translated_langs_for_autodub"?: Array<unknown>;
  "subtype_name_for_REST__"?: string;
  "is_eligible_for_poe"?: boolean;
  "original_lang_for_translations"?: string;
  "eligible_insights_entrypoints"?: string;
  "igbio_product"?: unknown;
  "hidden_likes_string_variant"?: number;
  "is_social_ufi_disabled"?: boolean;
  "boost_unavailable_reason"?: unknown;
  "boost_unavailable_identifier"?: unknown;
  "boost_unavailable_reason_v2"?: Array<unknown>;
  "client_cache_key"?: string;
  "can_reply"?: boolean;
  "photo_of_you"?: boolean;
  "media_attributions_data"?: Array<unknown>;
  "can_view_more_preview_comments"?: boolean;
  "mezql_token"?: string;
  "has_tagged_users"?: boolean;
  "is_eligible_content_for_post_roll_ad"?: boolean;
  "is_cutout_sticker_allowed"?: boolean;
  "is_photo_comments_composer_enabled_for_author"?: boolean;
  "hide_view_all_comment_entrypoint"?: boolean;
  "has_liked"?: boolean;
  "is_organic_product_tagging_eligible"?: boolean;
  "view_state_item_type"?: number;
  "video_sticker_locales"?: Array<unknown>;
  "is_paid_partnership"?: boolean;
  "is_in_profile_grid"?: boolean;
  "is_tagged_media_shared_to_viewer_profile_grid"?: boolean;
  "should_show_author_pog_for_tagged_media_shared_to_profile_grid"?: boolean;
  "inventory_source"?: string;
  "integrity_review_decision"?: string;
  "has_delayed_metadata"?: boolean;
  "filter_type"?: number;
  "deleted_reason"?: number;
  "device_timestamp"?: number;
  "is_reshare_of_text_post_app_media_in_ig"?: boolean;
  "timeline_pinned_user_ids"?: Array<unknown>;
  "is_open_to_public_submission"?: boolean;
  "profile_grid_control_enabled"?: boolean;
  "can_see_insights_as_brand"?: boolean;
  "media_reposter_bottomsheet_enabled"?: boolean;
  "coauthor_producer_can_see_organic_insights"?: boolean;
  "share_count_disabled"?: boolean;
  "is_visual_reply_commenter_notice_enabled"?: boolean;
  "should_request_ads"?: boolean;
  "subscribe_cta_visible"?: boolean;
  "sharing_friction_info"?: {
  "bloks_app_url"?: unknown;
  "sharing_friction_payload"?: unknown;
  "should_have_sharing_friction"?: boolean;
  [key: string]: unknown;
};
  "media_overlay_info"?: unknown;
  "fb_user_tags"?: {
  "in"?: Array<unknown>;
  [key: string]: unknown;
};
  "coauthor_producers"?: Array<unknown>;
  "cutout_sticker_info"?: Array<unknown>;
  "invited_coauthor_producers"?: Array<unknown>;
  "gen_ai_detection_method"?: {
  "detection_method"?: string;
  [key: string]: unknown;
};
  "comment_inform_treatment"?: {
  "should_have_inform_treatment"?: boolean;
  "text"?: string;
  "action_type"?: unknown;
  "url"?: unknown;
  [key: string]: unknown;
};
  "creative_config"?: unknown;
  "caption"?: {
  "strong_id__"?: string;
  "pk"?: string;
  "bit_flags"?: number;
  "content_type"?: string;
  "created_at"?: number;
  "created_at_utc"?: number;
  "did_report_as_spam"?: boolean;
  "is_covered"?: boolean;
  "is_ranked_comment"?: boolean;
  "media_id"?: string;
  "private_reply_status"?: number;
  "share_enabled"?: boolean;
  "status"?: string;
  "text"?: string;
  "type"?: number;
  "user"?: {
  "strong_id__"?: string;
  "id"?: string;
  "pk"?: number;
  "pk_id"?: string;
  "username"?: string;
  "full_name"?: string;
  "is_private"?: boolean;
  "is_verified"?: boolean;
  "profile_pic_id"?: string;
  "profile_pic_url"?: string;
  "fbid_v2"?: string;
  "is_unpublished"?: boolean;
  [key: string]: unknown;
};
  "user_id"?: number;
  [key: string]: unknown;
};
  "music_metadata"?: unknown;
  "meta_ai_suggested_prompts"?: Array<unknown>;
  "user"?: {
  "is_embeds_disabled"?: boolean;
  "id"?: string;
  "pk"?: number;
  "pk_id"?: string;
  "strong_id__"?: string;
  "fbid_v2"?: string;
  "profile_pic_id"?: string;
  "profile_pic_url"?: string;
  "eligible_for_text_app_activation_badge"?: boolean;
  "interop_messaging_user_fbid"?: string;
  "username"?: string;
  "full_name"?: string;
  "is_private"?: boolean;
  "is_unpublished"?: boolean;
  "is_verified"?: boolean;
  "show_account_transparency_details"?: boolean;
  "transparency_product_enabled"?: boolean;
  "third_party_downloads_enabled"?: number;
  "feed_post_reshare_disabled"?: boolean;
  "account_badges"?: Array<unknown>;
  "account_type"?: number;
  "has_anonymous_profile_picture"?: boolean;
  "fan_club_info"?: {
  "autosave_to_exclusive_highlight"?: unknown;
  "connected_member_count"?: unknown;
  "fan_club_id"?: unknown;
  "fan_club_name"?: unknown;
  "fan_consideration_page_revamp_eligiblity"?: unknown;
  "has_enough_subscribers_for_ssc"?: unknown;
  "is_fan_club_gifting_eligible"?: unknown;
  "is_fan_club_referral_eligible"?: unknown;
  "subscriber_count"?: unknown;
  "has_created_ssc"?: unknown;
  "is_free_trial_eligible"?: unknown;
  "largest_public_bc_id"?: unknown;
  "should_show_playlists_in_profile_tab"?: unknown;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "clips_metadata"?: {
  "achievements_info"?: {
  "num_earned_achievements"?: unknown;
  "show_achievements"?: boolean;
  [key: string]: unknown;
};
  "additional_audio_info"?: {
  "additional_audio_username"?: unknown;
  "audio_reattribution_info"?: {
  "should_allow_restore"?: boolean;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "asset_recommendation_info"?: unknown;
  "audio_ranking_info"?: {
  "best_audio_cluster_id"?: string;
  [key: string]: unknown;
};
  "audio_type"?: string;
  "branded_content_tag_info"?: {
  "can_add_tag"?: boolean;
  [key: string]: unknown;
};
  "clips_creation_entry_point"?: string;
  "content_appreciation_info"?: {
  "enabled"?: boolean;
  "entry_point_container"?: {
  "comment"?: {
  "action_type"?: string;
  [key: string]: unknown;
};
  "overflow"?: unknown;
  "pill"?: {
  "action_type"?: string;
  "priority"?: number;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "contextual_highlight_info"?: unknown;
  "cutout_sticker_info"?: Array<unknown>;
  "disable_use_in_clips_client_cache"?: boolean;
  "featured_label"?: unknown;
  "is_fan_club_promo_video"?: unknown;
  "is_public_chat_welcome_video"?: boolean;
  "is_shared_to_fb"?: boolean;
  "mashup_info"?: {
  "can_toggle_mashups_allowed"?: boolean;
  "formatted_mashups_count"?: unknown;
  "has_been_mashed_up"?: boolean;
  "has_nonmimicable_additional_audio"?: boolean;
  "is_creator_requesting_mashup"?: boolean;
  "is_light_weight_check"?: boolean;
  "is_pivot_page_available"?: boolean;
  "is_light_weight_reuse_allowed_check"?: boolean;
  "is_reuse_allowed"?: boolean;
  "mashup_type"?: unknown;
  "mashups_allowed"?: boolean;
  "non_privacy_filtered_mashups_media_count"?: number;
  "original_media"?: unknown;
  "privacy_filtered_mashups_media_count"?: unknown;
  [key: string]: unknown;
};
  "music_canonical_id"?: string;
  "music_info"?: {
  "music_asset_info"?: {
  "allows_saving"?: boolean;
  "artist_id"?: string;
  "audio_asset_id"?: string;
  "audio_cluster_id"?: string;
  "cover_artwork_thumbnail_uri"?: string;
  "cover_artwork_uri"?: string;
  "dark_message"?: unknown;
  "dash_manifest"?: unknown;
  "display_artist"?: string;
  "duration_in_ms"?: number;
  "fast_start_progressive_download_url"?: string;
  "has_lyrics"?: boolean;
  "highlight_start_times_in_ms"?: Array<number>;
  "id"?: string;
  "ig_username"?: string;
  "is_eligible_for_audio_effects"?: boolean;
  "is_explicit"?: boolean;
  "progressive_download_url"?: string;
  "reactive_audio_download_url"?: unknown;
  "sanitized_title"?: unknown;
  "subtitle"?: string;
  "title"?: string;
  "spotify_track_metadata"?: unknown;
  "lyrics"?: unknown;
  "song_monetization_info"?: unknown;
  "licensed_music_subtype"?: string;
  "is_eligible_for_vinyl_sticker"?: boolean;
  "web_30s_preview_download_url"?: string;
  [key: string]: unknown;
};
  "music_consumption_info"?: {
  "allow_media_creation_with_music"?: boolean;
  "audio_asset_start_time_in_ms"?: number;
  "derived_content_start_time_in_composition_in_ms"?: unknown;
  "display_labels"?: unknown;
  "audio_filter_infos"?: Array<unknown>;
  "audio_muting_info"?: {
  "allow_audio_editing"?: boolean;
  "mute_audio"?: boolean;
  "mute_reason_str"?: string;
  "show_muted_audio_toast"?: boolean;
  [key: string]: unknown;
};
  "contains_lyrics"?: unknown;
  "derived_content_id"?: unknown;
  "ig_artist"?: {
  "strong_id__"?: string;
  "id"?: string;
  "full_name"?: string;
  "is_private"?: boolean;
  "is_verified"?: boolean;
  "pk"?: number;
  "pk_id"?: string;
  "profile_pic_id"?: string;
  "profile_pic_url"?: string;
  "username"?: string;
  [key: string]: unknown;
};
  "is_bookmarked"?: boolean;
  "is_trending_in_clips"?: boolean;
  "overlap_duration_in_ms"?: number;
  "placeholder_profile_pic_url"?: string;
  "should_allow_music_editing"?: boolean;
  "should_mute_audio"?: boolean;
  "should_mute_audio_reason"?: string;
  "should_render_soundwave"?: boolean;
  "trend_rank"?: unknown;
  "previous_trend_rank"?: unknown;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "nux_info"?: unknown;
  "original_sound_info"?: unknown;
  "originality_info"?: unknown;
  "professional_clips_upsell_type"?: number;
  "show_achievements"?: boolean;
  "reels_on_the_rise_info"?: unknown;
  "reusable_text_attribute_string"?: unknown;
  "reusable_text_info"?: unknown;
  "shopping_info"?: unknown;
  "template_info"?: unknown;
  "viewer_interaction_settings"?: unknown;
  [key: string]: unknown;
};
  "id"?: string;
  "strong_id__"?: string;
  "pk"?: string;
  "fbid"?: string;
  "media_type"?: number;
  "like_and_view_counts_disabled"?: boolean;
  "code"?: string;
  "taken_at"?: number;
  "product_type"?: string;
  "caption_is_edited"?: boolean;
  "can_viewer_reshare"?: boolean;
  "can_viewer_save"?: boolean;
  "comment_count"?: number;
  "are_remixes_crosspostable"?: boolean;
  "video_versions"?: Array<{
  "url"?: string;
  "height"?: number;
  "width"?: number;
  "type"?: number;
  "id"?: string;
  "fallback"?: unknown;
  "url_expiration_timestamp_us"?: unknown;
  "bandwidth"?: number;
  [key: string]: unknown;
}>;
  "image_versions2"?: {
  "candidates"?: Array<{
  "estimated_scans_sizes"?: Array<unknown>;
  "height"?: number;
  "scans_profile"?: unknown;
  "url"?: string;
  "width"?: number;
  [key: string]: unknown;
}>;
  "additional_candidates"?: {
  "first_frame"?: {
  "estimated_scans_sizes"?: Array<unknown>;
  "height"?: number;
  "scans_profile"?: unknown;
  "url"?: string;
  "width"?: number;
  [key: string]: unknown;
};
  "igtv_first_frame"?: {
  "estimated_scans_sizes"?: Array<unknown>;
  "height"?: number;
  "scans_profile"?: unknown;
  "url"?: string;
  "width"?: number;
  [key: string]: unknown;
};
  "smart_frame"?: unknown;
  [key: string]: unknown;
};
  "scrubber_spritesheet_info_candidates"?: {
  "default"?: {
  "sprite_urls"?: Array<string>;
  "file_size_kb"?: number;
  "max_thumbnails_per_sprite"?: number;
  "rendered_width"?: number;
  "sprite_height"?: number;
  "sprite_width"?: number;
  "thumbnail_duration"?: number;
  "thumbnail_height"?: number;
  "thumbnail_width"?: number;
  "thumbnails_per_row"?: number;
  "total_thumbnail_num_per_sprite"?: number;
  "video_length"?: number;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "smart_thumbnail_enabled"?: unknown;
  [key: string]: unknown;
};
  "has_audio"?: boolean;
  "like_count"?: number;
  "locations"?: Array<unknown>;
  "is_dash_eligible"?: number;
  "is_unified_video"?: boolean;
  "enable_media_notes_production"?: boolean;
  "play_count"?: number;
  "fb_play_count"?: number;
  "ig_play_count"?: number;
  "is_third_party_downloads_eligible"?: boolean;
  "original_width"?: number;
  "original_height"?: number;
  "is_reuse_allowed"?: boolean;
  "has_shared_to_fb"?: number;
  "has_privately_liked"?: boolean;
  "ig_media_sharing_disabled"?: boolean;
  "organic_tracking_token"?: string;
  "has_views_fetching"?: boolean;
  "video_duration"?: number;
  "is_post_live_clips_media"?: boolean;
  "is_quiet_post"?: boolean;
  "is_comments_gif_composer_enabled"?: boolean;
  "clips_tab_pinned_user_ids"?: Array<unknown>;
  [key: string]: unknown;
}) | ({
  "gen_ai_chat_with_ai_cta_info"?: unknown;
  "collaborator_edit_eligibility"?: boolean;
  "number_of_qualities"?: number;
  "related_ads_pivots_media_info"?: string;
  "is_artist_pick"?: boolean;
  "translated_langs_for_autodub"?: Array<unknown>;
  "subtype_name_for_REST__"?: string;
  "is_eligible_for_poe"?: boolean;
  "original_lang_for_translations"?: string;
  "eligible_insights_entrypoints"?: string;
  "igbio_product"?: unknown;
  "hidden_likes_string_variant"?: number;
  "is_social_ufi_disabled"?: boolean;
  "boost_unavailable_reason"?: unknown;
  "boost_unavailable_identifier"?: unknown;
  "boost_unavailable_reason_v2"?: Array<unknown>;
  "client_cache_key"?: string;
  "can_reply"?: boolean;
  "photo_of_you"?: boolean;
  "media_attributions_data"?: Array<unknown>;
  "media_ui_attributions_data"?: Array<unknown>;
  "can_view_more_preview_comments"?: boolean;
  "mezql_token"?: string;
  "has_tagged_users"?: boolean;
  "is_eligible_content_for_post_roll_ad"?: boolean;
  "is_cutout_sticker_allowed"?: boolean;
  "is_photo_comments_composer_enabled_for_author"?: boolean;
  "hide_view_all_comment_entrypoint"?: boolean;
  "has_liked"?: boolean;
  "is_organic_product_tagging_eligible"?: boolean;
  "view_state_item_type"?: number;
  "video_sticker_locales"?: Array<unknown>;
  "is_paid_partnership"?: boolean;
  "is_in_profile_grid"?: boolean;
  "is_tagged_media_shared_to_viewer_profile_grid"?: boolean;
  "should_show_author_pog_for_tagged_media_shared_to_profile_grid"?: boolean;
  "inventory_source"?: string;
  "integrity_review_decision"?: string;
  "has_delayed_metadata"?: boolean;
  "filter_type"?: number;
  "deleted_reason"?: number;
  "device_timestamp"?: number;
  "is_reshare_of_text_post_app_media_in_ig"?: boolean;
  "timeline_pinned_user_ids"?: Array<unknown>;
  "is_open_to_public_submission"?: boolean;
  "profile_grid_control_enabled"?: boolean;
  "can_see_insights_as_brand"?: boolean;
  "media_reposter_bottomsheet_enabled"?: boolean;
  "coauthor_producer_can_see_organic_insights"?: boolean;
  "share_count_disabled"?: boolean;
  "is_visual_reply_commenter_notice_enabled"?: boolean;
  "should_request_ads"?: boolean;
  "subscribe_cta_visible"?: boolean;
  "sharing_friction_info"?: {
  "bloks_app_url"?: unknown;
  "sharing_friction_payload"?: unknown;
  "should_have_sharing_friction"?: boolean;
  [key: string]: unknown;
};
  "media_overlay_info"?: unknown;
  "fb_user_tags"?: {
  "in"?: Array<unknown>;
  [key: string]: unknown;
};
  "coauthor_producers"?: Array<unknown>;
  "cutout_sticker_info"?: Array<unknown>;
  "invited_coauthor_producers"?: Array<unknown>;
  "gen_ai_detection_method"?: {
  "detection_method"?: string;
  [key: string]: unknown;
};
  "comment_inform_treatment"?: {
  "should_have_inform_treatment"?: boolean;
  "text"?: string;
  "action_type"?: unknown;
  "url"?: unknown;
  [key: string]: unknown;
};
  "creative_config"?: unknown;
  "usertags"?: {
  "in"?: Array<{
  "show_category_of_user"?: unknown;
  "position"?: Array<number>;
  "user"?: {
  "strong_id__"?: string;
  "id"?: string;
  "full_name"?: string;
  "has_onboarded_to_text_post_app"?: unknown;
  "is_private"?: boolean;
  "is_verified"?: boolean;
  "pk"?: string;
  "pk_id"?: string;
  "profile_pic_id"?: string;
  "profile_pic_url"?: string;
  "username"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  "caption"?: {
  "strong_id__"?: string;
  "pk"?: string;
  "bit_flags"?: number;
  "content_type"?: string;
  "created_at"?: number;
  "created_at_utc"?: number;
  "did_report_as_spam"?: boolean;
  "is_covered"?: boolean;
  "is_ranked_comment"?: boolean;
  "media_id"?: string;
  "private_reply_status"?: number;
  "share_enabled"?: boolean;
  "status"?: string;
  "text"?: string;
  "type"?: number;
  "user"?: {
  "strong_id__"?: string;
  "id"?: string;
  "pk"?: number;
  "pk_id"?: string;
  "username"?: string;
  "full_name"?: string;
  "is_private"?: boolean;
  "is_verified"?: boolean;
  "profile_pic_id"?: string;
  "profile_pic_url"?: string;
  "fbid_v2"?: string;
  "is_unpublished"?: boolean;
  [key: string]: unknown;
};
  "user_id"?: number;
  [key: string]: unknown;
};
  "music_metadata"?: unknown;
  "meta_ai_suggested_prompts"?: Array<unknown>;
  "user"?: {
  "is_embeds_disabled"?: boolean;
  "id"?: string;
  "pk"?: number;
  "pk_id"?: string;
  "strong_id__"?: string;
  "fbid_v2"?: string;
  "profile_pic_id"?: string;
  "profile_pic_url"?: string;
  "eligible_for_text_app_activation_badge"?: boolean;
  "interop_messaging_user_fbid"?: string;
  "username"?: string;
  "full_name"?: string;
  "is_private"?: boolean;
  "is_unpublished"?: boolean;
  "is_verified"?: boolean;
  "show_account_transparency_details"?: boolean;
  "transparency_product_enabled"?: boolean;
  "third_party_downloads_enabled"?: number;
  "feed_post_reshare_disabled"?: boolean;
  "account_badges"?: Array<unknown>;
  "account_type"?: number;
  "has_anonymous_profile_picture"?: boolean;
  "fan_club_info"?: {
  "autosave_to_exclusive_highlight"?: unknown;
  "connected_member_count"?: unknown;
  "fan_club_id"?: unknown;
  "fan_club_name"?: unknown;
  "fan_consideration_page_revamp_eligiblity"?: unknown;
  "has_enough_subscribers_for_ssc"?: unknown;
  "is_fan_club_gifting_eligible"?: unknown;
  "is_fan_club_referral_eligible"?: unknown;
  "subscriber_count"?: unknown;
  "has_created_ssc"?: unknown;
  "is_free_trial_eligible"?: unknown;
  "largest_public_bc_id"?: unknown;
  "should_show_playlists_in_profile_tab"?: unknown;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "clips_metadata"?: {
  "achievements_info"?: {
  "num_earned_achievements"?: unknown;
  "show_achievements"?: boolean;
  [key: string]: unknown;
};
  "additional_audio_info"?: {
  "additional_audio_username"?: unknown;
  "audio_reattribution_info"?: {
  "should_allow_restore"?: boolean;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "asset_recommendation_info"?: unknown;
  "audio_ranking_info"?: {
  "best_audio_cluster_id"?: string;
  [key: string]: unknown;
};
  "audio_type"?: string;
  "branded_content_tag_info"?: {
  "can_add_tag"?: boolean;
  [key: string]: unknown;
};
  "clips_creation_entry_point"?: string;
  "content_appreciation_info"?: {
  "enabled"?: boolean;
  "entry_point_container"?: {
  "comment"?: {
  "action_type"?: string;
  [key: string]: unknown;
};
  "overflow"?: unknown;
  "pill"?: {
  "action_type"?: string;
  "priority"?: number;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "contextual_highlight_info"?: unknown;
  "cutout_sticker_info"?: Array<unknown>;
  "disable_use_in_clips_client_cache"?: boolean;
  "featured_label"?: unknown;
  "is_fan_club_promo_video"?: unknown;
  "is_public_chat_welcome_video"?: boolean;
  "is_shared_to_fb"?: boolean;
  "mashup_info"?: {
  "can_toggle_mashups_allowed"?: boolean;
  "formatted_mashups_count"?: unknown;
  "has_been_mashed_up"?: boolean;
  "has_nonmimicable_additional_audio"?: boolean;
  "is_creator_requesting_mashup"?: boolean;
  "is_light_weight_check"?: boolean;
  "is_pivot_page_available"?: boolean;
  "is_light_weight_reuse_allowed_check"?: boolean;
  "is_reuse_allowed"?: boolean;
  "mashup_type"?: unknown;
  "mashups_allowed"?: boolean;
  "non_privacy_filtered_mashups_media_count"?: number;
  "original_media"?: unknown;
  "privacy_filtered_mashups_media_count"?: unknown;
  [key: string]: unknown;
};
  "music_canonical_id"?: string;
  "music_info"?: {
  "music_asset_info"?: {
  "allows_saving"?: boolean;
  "artist_id"?: string;
  "audio_asset_id"?: string;
  "audio_cluster_id"?: string;
  "cover_artwork_thumbnail_uri"?: string;
  "cover_artwork_uri"?: string;
  "dark_message"?: unknown;
  "dash_manifest"?: unknown;
  "display_artist"?: string;
  "duration_in_ms"?: number;
  "fast_start_progressive_download_url"?: string;
  "has_lyrics"?: boolean;
  "highlight_start_times_in_ms"?: Array<number>;
  "id"?: string;
  "ig_username"?: string;
  "is_eligible_for_audio_effects"?: boolean;
  "is_explicit"?: boolean;
  "progressive_download_url"?: string;
  "reactive_audio_download_url"?: unknown;
  "sanitized_title"?: unknown;
  "subtitle"?: string;
  "title"?: string;
  "spotify_track_metadata"?: unknown;
  "lyrics"?: unknown;
  "song_monetization_info"?: unknown;
  "licensed_music_subtype"?: string;
  "is_eligible_for_vinyl_sticker"?: boolean;
  "web_30s_preview_download_url"?: string;
  [key: string]: unknown;
};
  "music_consumption_info"?: {
  "allow_media_creation_with_music"?: boolean;
  "audio_asset_start_time_in_ms"?: number;
  "derived_content_start_time_in_composition_in_ms"?: unknown;
  "display_labels"?: unknown;
  "audio_filter_infos"?: Array<unknown>;
  "audio_muting_info"?: {
  "allow_audio_editing"?: boolean;
  "mute_audio"?: boolean;
  "mute_reason_str"?: string;
  "show_muted_audio_toast"?: boolean;
  [key: string]: unknown;
};
  "contains_lyrics"?: unknown;
  "derived_content_id"?: unknown;
  "ig_artist"?: {
  "strong_id__"?: string;
  "id"?: string;
  "full_name"?: string;
  "is_private"?: boolean;
  "is_verified"?: boolean;
  "pk"?: number;
  "pk_id"?: string;
  "profile_pic_id"?: string;
  "profile_pic_url"?: string;
  "username"?: string;
  [key: string]: unknown;
};
  "is_bookmarked"?: boolean;
  "is_trending_in_clips"?: boolean;
  "overlap_duration_in_ms"?: number;
  "placeholder_profile_pic_url"?: string;
  "should_allow_music_editing"?: boolean;
  "should_mute_audio"?: boolean;
  "should_mute_audio_reason"?: string;
  "should_render_soundwave"?: boolean;
  "trend_rank"?: unknown;
  "previous_trend_rank"?: unknown;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "nux_info"?: unknown;
  "original_sound_info"?: unknown;
  "originality_info"?: unknown;
  "professional_clips_upsell_type"?: number;
  "show_achievements"?: boolean;
  "reels_on_the_rise_info"?: unknown;
  "reusable_text_attribute_string"?: unknown;
  "reusable_text_info"?: unknown;
  "shopping_info"?: unknown;
  "template_info"?: unknown;
  "viewer_interaction_settings"?: unknown;
  [key: string]: unknown;
};
  "id"?: string;
  "strong_id__"?: string;
  "pk"?: string;
  "fbid"?: string;
  "media_type"?: number;
  "like_and_view_counts_disabled"?: boolean;
  "code"?: string;
  "taken_at"?: number;
  "product_type"?: string;
  "caption_is_edited"?: boolean;
  "can_viewer_reshare"?: boolean;
  "can_viewer_save"?: boolean;
  "comment_count"?: number;
  "are_remixes_crosspostable"?: boolean;
  "video_versions"?: Array<{
  "url"?: string;
  "height"?: number;
  "width"?: number;
  "type"?: number;
  "id"?: string;
  "fallback"?: unknown;
  "url_expiration_timestamp_us"?: unknown;
  "bandwidth"?: number;
  [key: string]: unknown;
}>;
  "image_versions2"?: {
  "candidates"?: Array<{
  "estimated_scans_sizes"?: Array<unknown>;
  "height"?: number;
  "scans_profile"?: unknown;
  "url"?: string;
  "width"?: number;
  [key: string]: unknown;
}>;
  "additional_candidates"?: {
  "first_frame"?: {
  "estimated_scans_sizes"?: Array<unknown>;
  "height"?: number;
  "scans_profile"?: unknown;
  "url"?: string;
  "width"?: number;
  [key: string]: unknown;
};
  "igtv_first_frame"?: {
  "estimated_scans_sizes"?: Array<unknown>;
  "height"?: number;
  "scans_profile"?: unknown;
  "url"?: string;
  "width"?: number;
  [key: string]: unknown;
};
  "smart_frame"?: unknown;
  [key: string]: unknown;
};
  "scrubber_spritesheet_info_candidates"?: {
  "default"?: {
  "sprite_urls"?: Array<string>;
  "file_size_kb"?: number;
  "max_thumbnails_per_sprite"?: number;
  "rendered_width"?: number;
  "sprite_height"?: number;
  "sprite_width"?: number;
  "thumbnail_duration"?: number;
  "thumbnail_height"?: number;
  "thumbnail_width"?: number;
  "thumbnails_per_row"?: number;
  "total_thumbnail_num_per_sprite"?: number;
  "video_length"?: number;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "smart_thumbnail_enabled"?: unknown;
  [key: string]: unknown;
};
  "has_audio"?: boolean;
  "like_count"?: number;
  "locations"?: Array<unknown>;
  "is_dash_eligible"?: number;
  "is_unified_video"?: boolean;
  "enable_media_notes_production"?: boolean;
  "play_count"?: number;
  "fb_play_count"?: number;
  "ig_play_count"?: number;
  "is_third_party_downloads_eligible"?: boolean;
  "original_width"?: number;
  "original_height"?: number;
  "is_reuse_allowed"?: boolean;
  "has_shared_to_fb"?: number;
  "has_privately_liked"?: boolean;
  "ig_media_sharing_disabled"?: boolean;
  "organic_tracking_token"?: string;
  "has_views_fetching"?: boolean;
  "video_duration"?: number;
  "is_post_live_clips_media"?: boolean;
  "is_quiet_post"?: boolean;
  "is_comments_gif_composer_enabled"?: boolean;
  "media_cropping_info"?: {
  "four_by_three_crop"?: {
  "crop_left"?: number;
  "crop_right"?: number;
  "crop_top"?: number;
  "crop_bottom"?: number;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "clips_tab_pinned_user_ids"?: Array<unknown>;
  [key: string]: unknown;
})>;
  "cursor"?: string;
  "has_more"?: boolean;
  [key: string]: unknown;
};

export type GetV1InstagramReelsTrendingParams = Record<string, never>;

export type GetV1InstagramReelsTrendingResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "data"?: {
  "reels"?: Array<{
  "id"?: string;
  "pk"?: string;
  "shortcode"?: string;
  "url"?: string;
  "caption"?: string;
  "taken_at"?: string;
  "media_type"?: number;
  "product_type"?: string;
  "video_url"?: string;
  "video_versions"?: Array<{
  "type"?: number;
  "width"?: number;
  "height"?: number;
  "url"?: string;
  [key: string]: unknown;
}>;
  "image_url"?: string;
  "image_versions2"?: {
  "candidates"?: Array<{
  "width"?: number;
  "height"?: number;
  "url"?: string;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  "original_width"?: number;
  "original_height"?: number;
  "has_audio"?: boolean;
  "like_count"?: number;
  "comment_count"?: number;
  "play_count"?: number;
  "ig_play_count"?: number;
  "clips_metadata"?: {
  [key: string]: unknown;
};
  "user"?: {
  "id"?: string;
  "pk"?: string;
  "username"?: string;
  "full_name"?: string;
  "profile_pic_url"?: string;
  "is_verified"?: boolean;
  "is_private"?: boolean;
  [key: string]: unknown;
};
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  [key: string]: unknown;
};

export type GetV2InstagramPostCommentsParams = {
  "url": string;
  "cursor"?: string;
  "include_replies"?: boolean;
};

export type GetV2InstagramPostCommentsResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "comments"?: Array<{
  "id"?: string;
  "text"?: string;
  "created_at"?: string;
  "comment_like_count"?: number;
  "child_comment_count"?: number;
  "replies"?: Array<unknown>;
  "replies_cursor"?: unknown;
  "has_more_replies"?: boolean;
  "user"?: {
  "is_verified"?: boolean;
  "id"?: string;
  "pk"?: string;
  "is_unpublished"?: unknown;
  "profile_pic_url"?: string;
  "username"?: string;
  "fbid_v2"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
}>;
  "cursor"?: string;
  [key: string]: unknown;
};

export type GetV1InstagramPostCommentRepliesParams = {
  "url": string;
  "comment_id": string;
  "cursor"?: string;
};

export type GetV1InstagramPostCommentRepliesResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "comments"?: Array<{
  "id"?: string;
  "text"?: string;
  "comment_like_count"?: unknown;
  "child_comment_count"?: number;
  "created_at"?: string;
  "parent_comment_id"?: string;
  "user"?: {
  "id"?: string;
  "pk"?: string;
  "username"?: string;
  "is_verified"?: boolean;
  "profile_pic_url"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
}>;
  "cursor"?: unknown;
  "has_more"?: boolean;
  [key: string]: unknown;
};

export type GetV1InstagramUserHighlightsParams = {
  "user_id"?: string;
  "handle"?: string;
};

export type GetV1InstagramUserHighlightsResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "highlights"?: Array<{
  "__typename"?: string;
  "id"?: string;
  "cover_media"?: {
  "thumbnail_src"?: string;
  [key: string]: unknown;
};
  "cover_media_cropped_thumbnail"?: {
  "url"?: string;
  [key: string]: unknown;
};
  "owner"?: {
  "__typename"?: string;
  "id"?: string;
  "profile_pic_url"?: string;
  "username"?: string;
  [key: string]: unknown;
};
  "title"?: string;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};

export type GetV1InstagramUserHighlightDetailParams = {
  "id"?: string;
};

export type GetV1InstagramUserHighlightDetailResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "id"?: string;
  "latest_reel_media"?: number;
  "seen"?: unknown;
  "can_reply"?: boolean;
  "can_gif_quick_reply"?: boolean;
  "can_reshare"?: boolean;
  "reel_type"?: string;
  "ad_expiry_timestamp_in_millis"?: unknown;
  "is_cta_sticker_available"?: unknown;
  "app_sticker_info"?: unknown;
  "should_treat_link_sticker_as_cta"?: unknown;
  "pool_refresh_ttl_in_sec"?: unknown;
  "can_react_with_avatar"?: boolean;
  "cover_media"?: {
  "cropped_image_version"?: {
  "width"?: number;
  "height"?: number;
  "url"?: string;
  "scans_profile"?: string;
  [key: string]: unknown;
};
  "crop_rect"?: Array<(number) | (number)>;
  "media_id"?: string;
  "full_image_version"?: unknown;
  "upload_id"?: unknown;
  [key: string]: unknown;
};
  "user"?: {
  "pk"?: string;
  "pk_id"?: string;
  "full_name"?: string;
  "is_private"?: boolean;
  "strong_id__"?: string;
  "id"?: string;
  "username"?: string;
  "is_verified"?: boolean;
  "profile_pic_id"?: string;
  "profile_pic_url"?: string;
  "interop_messaging_user_fbid"?: number;
  "transparency_product_enabled"?: boolean;
  [key: string]: unknown;
};
  "items"?: Array<{
  "pk"?: string;
  "id"?: string;
  "is_visual_reply_commenter_notice_enabled"?: boolean;
  "like_and_view_counts_disabled"?: boolean;
  "is_post_live_clips_media"?: boolean;
  "is_reshare_of_text_post_app_media_in_ig"?: boolean;
  "is_reel_media"?: boolean;
  "fbid"?: string;
  "device_timestamp"?: number;
  "caption_is_edited"?: boolean;
  "strong_id__"?: string;
  "is_quicksnap_recap"?: boolean;
  "deleted_reason"?: number;
  "mezql_token"?: string;
  "imported_taken_at"?: number;
  "should_request_ads"?: boolean;
  "is_terminal_video_segment"?: boolean;
  "integrity_review_decision"?: string;
  "client_cache_key"?: string;
  "comment_threading_enabled"?: boolean;
  "is_unified_video"?: boolean;
  "commerciality_status"?: string;
  "caption_position"?: number;
  "has_privately_liked"?: boolean;
  "filter_type"?: number;
  "taken_at"?: number;
  "hide_view_all_comment_entrypoint"?: boolean;
  "is_comments_gif_composer_enabled"?: boolean;
  "video_sticker_locales"?: Array<unknown>;
  "is_dash_eligible"?: number;
  "video_dash_manifest"?: string;
  "number_of_qualities"?: number;
  "video_versions"?: Array<{
  "bandwidth"?: unknown;
  "height"?: number;
  "type"?: number;
  "url"?: string;
  "width"?: number;
  [key: string]: unknown;
}>;
  "video_duration"?: number;
  "has_audio"?: boolean;
  "can_viewer_save"?: boolean;
  "shop_routing_user_id"?: unknown;
  "is_organic_product_tagging_eligible"?: boolean;
  "product_suggestions"?: Array<unknown>;
  "photo_of_you"?: boolean;
  "can_see_insights_as_brand"?: boolean;
  "media_type"?: number;
  "code"?: string;
  "caption"?: unknown;
  "sharing_friction_info"?: {
  "bloks_app_url"?: unknown;
  "should_have_sharing_friction"?: boolean;
  "sharing_friction_payload"?: unknown;
  [key: string]: unknown;
};
  "timeline_pinned_user_ids"?: Array<unknown>;
  "has_translation"?: boolean;
  "original_media_has_visual_reply_media"?: boolean;
  "coauthor_producers"?: Array<unknown>;
  "coauthor_producer_can_see_organic_insights"?: boolean;
  "invited_coauthor_producers"?: Array<unknown>;
  "is_in_profile_grid"?: boolean;
  "profile_grid_control_enabled"?: boolean;
  "user"?: {
  "fbid_v2"?: string;
  "full_name"?: string;
  "id"?: string;
  "username"?: string;
  [key: string]: unknown;
};
  "owner"?: {
  "full_name"?: string;
  "id"?: string;
  "is_private"?: boolean;
  "pk"?: string;
  "pk_id"?: string;
  "strong_id__"?: string;
  "account_type"?: number;
  "account_badges"?: Array<unknown>;
  "hd_profile_pic_versions"?: Array<{
  "height"?: number;
  "url"?: string;
  "width"?: number;
  [key: string]: unknown;
}>;
  "is_verified"?: boolean;
  "profile_pic_id"?: string;
  "profile_pic_url"?: string;
  "username"?: string;
  [key: string]: unknown;
};
  "image_versions2"?: {
  "candidates"?: Array<{
  "width"?: number;
  "height"?: number;
  "url"?: string;
  "scans_profile"?: string;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  "original_width"?: number;
  "original_height"?: number;
  "product_type"?: string;
  "is_paid_partnership"?: boolean;
  "music_metadata"?: unknown;
  "ig_media_sharing_disabled"?: boolean;
  "boost_unavailable_identifier"?: unknown;
  "boost_unavailable_reason"?: unknown;
  "boost_unavailable_reason_v2"?: Array<unknown>;
  "subscribe_cta_visible"?: boolean;
  "is_cutout_sticker_allowed"?: boolean;
  "cutout_sticker_info"?: Array<unknown>;
  "fb_aggregated_like_count"?: number;
  "fb_aggregated_comment_count"?: number;
  "open_carousel_show_follow_button"?: boolean;
  "is_tagged_media_shared_to_viewer_profile_grid"?: boolean;
  "should_show_author_pog_for_tagged_media_shared_to_profile_grid"?: boolean;
  "is_open_to_public_submission"?: boolean;
  "likers"?: Array<unknown>;
  "archive_story_deletion_ts"?: number;
  "can_send_prompt"?: boolean;
  "is_first_take"?: boolean;
  "is_from_discovery_surface"?: boolean;
  "is_rollcall_v2"?: boolean;
  "supports_reel_reactions"?: boolean;
  "is_photo_mash_story"?: boolean;
  "can_play_spotify_audio"?: boolean;
  "is_superlative"?: boolean;
  "show_one_tap_fb_share_tooltip"?: boolean;
  "can_reply"?: boolean;
  "can_reshare"?: boolean;
  [key: string]: unknown;
}>;
  "is_nux"?: boolean;
  "title"?: string;
  "created_at"?: number;
  "is_pinned_highlight"?: boolean;
  "prefetch_count"?: number;
  "media_count"?: number;
  "media_ids"?: Array<string>;
  "is_converted_to_clips"?: boolean;
  "disabled_reply_types"?: Array<string>;
  "highlight_reel_type"?: string;
  "is_added_to_main_grid"?: boolean;
  "is_archived"?: boolean;
  "is_fit_green"?: boolean;
  [key: string]: unknown;
};

export type GetV1InstagramProfilePostCountParams = {
  "handle": string;
};

export type GetV1InstagramProfilePostCountResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "data"?: {
  "handle"?: string;
  "media_count"?: number;
  [key: string]: unknown;
};
  [key: string]: unknown;
};

export type GetV1InstagramUserEmbedParams = {
  "handle": string;
};

export type GetV1InstagramUserEmbedResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "html"?: string;
  [key: string]: unknown;
};

export type GetV1TelegramChannelParams = {
  "handle": string;
  "cache_max_age"?: "1d" | "3d" | "7d" | "14d" | "30d";
};

export type GetV1TelegramChannelResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "handle"?: string;
  "name"?: string;
  "description"?: string;
  "url"?: string;
  "avatar_url"?: string;
  "is_verified"?: boolean;
  "subscriber_count"?: number;
  "subscriber_count_text"?: string;
  "member_count"?: unknown;
  "member_count_text"?: unknown;
  "photo_count"?: number;
  "video_count"?: number;
  "file_count"?: unknown;
  "link_count"?: number;
  [key: string]: unknown;
};

export type GetV1TelegramChannelPostsParams = {
  "handle": string;
  "cursor"?: string;
  "cache_max_age"?: "1d" | "3d" | "7d" | "14d" | "30d";
};

export type GetV1TelegramChannelPostsResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "channel"?: {
  "handle"?: string;
  "name"?: string;
  "description"?: string;
  "url"?: string;
  "avatar_url"?: string;
  "is_verified"?: boolean;
  "subscriber_count"?: number;
  "subscriber_count_text"?: string;
  "member_count"?: unknown;
  "member_count_text"?: unknown;
  "photo_count"?: number;
  "video_count"?: number;
  "file_count"?: unknown;
  "link_count"?: number;
  [key: string]: unknown;
};
  "posts"?: Array<{
  "id"?: string;
  "channel_handle"?: string;
  "url"?: string;
  "author_name"?: string;
  "author_url"?: string;
  "text"?: string;
  "published_at"?: string;
  "view_count"?: number;
  "view_count_text"?: string;
  "reactions"?: Array<({
  "emoji"?: string;
  "emoji_id"?: unknown;
  "count"?: number;
  "count_text"?: string;
  [key: string]: unknown;
}) | ({
  "emoji"?: unknown;
  "emoji_id"?: string;
  "count"?: number;
  "count_text"?: string;
  [key: string]: unknown;
})>;
  "reaction_count"?: number;
  "forwarded_from"?: unknown;
  "media"?: Array<unknown>;
  "link_preview"?: unknown;
  [key: string]: unknown;
}>;
  "cursor"?: string;
  "has_more"?: boolean;
  [key: string]: unknown;
};

export type GetV1TelegramPostParams = {
  "url": string;
  "cache_max_age"?: "1d" | "3d" | "7d" | "14d" | "30d";
};

export type GetV1TelegramPostResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "id"?: string;
  "channel_handle"?: string;
  "url"?: string;
  "author_name"?: string;
  "author_url"?: string;
  "text"?: string;
  "published_at"?: string;
  "view_count"?: number;
  "view_count_text"?: string;
  "reactions"?: Array<({
  "emoji"?: string;
  "emoji_id"?: unknown;
  "count"?: number;
  "count_text"?: string;
  [key: string]: unknown;
}) | ({
  "emoji"?: unknown;
  "emoji_id"?: string;
  "count"?: number;
  "count_text"?: string;
  [key: string]: unknown;
})>;
  "reaction_count"?: number;
  "forwarded_from"?: unknown;
  "media"?: Array<unknown>;
  "link_preview"?: unknown;
  [key: string]: unknown;
};

export type GetV1YoutubeChannelParams = {
  "channelId"?: string;
  "handle"?: string;
  "url"?: string;
  "cache_max_age"?: "1d" | "3d" | "7d" | "14d" | "30d";
};

export type GetV1YoutubeChannelResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "channelId"?: string;
  "channel"?: string;
  "name"?: string;
  "avatar"?: {
  "image"?: {
  "sources"?: Array<{
  "url"?: string;
  "width"?: number;
  "height"?: number;
  [key: string]: unknown;
}>;
  "processor"?: {
  "borderImageProcessor"?: {
  "circular"?: boolean;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "avatarImageSize"?: string;
  "loggingDirectives"?: {
  "trackingParams"?: string;
  "visibility"?: {
  "types"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "description"?: string;
  "subscriberCount"?: number;
  "subscriberCountText"?: string;
  "videoCountText"?: string;
  "viewCountText"?: string;
  "joinedDateText"?: string;
  "tags"?: string;
  "email"?: unknown;
  "store"?: string;
  "twitter"?: string;
  "instagram"?: string;
  "links"?: Array<string>;
  "country"?: string;
  [key: string]: unknown;
};

export type GetV1YoutubeChannelVideosParams = {
  "channelId"?: string;
  "handle"?: string;
  "sort"?: "latest" | "popular";
  "continuationToken"?: string;
  "is_paid_promotions"?: string;
  "includeExtras"?: string;
};

export type GetV1YoutubeChannelVideosResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "videos"?: Array<{
  "type"?: string;
  "id"?: string;
  "url"?: string;
  "title"?: string;
  "description"?: string;
  "thumbnail"?: string;
  "channel"?: {
  "title"?: string;
  "thumbnail"?: unknown;
  [key: string]: unknown;
};
  "viewCountText"?: string;
  "viewCountInt"?: number;
  "publishedTimeText"?: string;
  "publishedTime"?: string;
  "lengthText"?: string;
  "lengthSeconds"?: number;
  "badges"?: Array<unknown>;
  [key: string]: unknown;
}>;
  "continuationToken"?: string;
  [key: string]: unknown;
};

export type GetV1YoutubeChannelPlaylistsParams = {
  "channelId"?: string;
  "handle"?: string;
  "continuationToken"?: string;
};

export type GetV1YoutubeChannelPlaylistsResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "playlists"?: Array<{
  "type"?: string;
  "id"?: string;
  "title"?: string;
  "thumbnail"?: string;
  "playlistUrl"?: string;
  "videoId"?: string;
  "videoUrl"?: string;
  "videoCount"?: number;
  "channel"?: {
  "id"?: string;
  "title"?: string;
  "handle"?: string;
  "channelUrl"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
}>;
  "continuationToken"?: string;
  [key: string]: unknown;
};

export type GetV1YoutubeChannelLivesParams = {
  "channelId"?: string;
  "handle"?: string;
  "continuationToken"?: string;
};

export type GetV1YoutubeChannelLivesResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "lives"?: Array<{
  "type"?: string;
  "id"?: string;
  "url"?: string;
  "title"?: string;
  "thumbnail"?: string;
  "channel"?: {
  "id"?: unknown;
  "title"?: unknown;
  "handle"?: unknown;
  "thumbnail"?: unknown;
  [key: string]: unknown;
};
  "viewCountText"?: string;
  "viewCountInt"?: number;
  "publishedTimeText"?: string;
  "lengthText"?: string;
  "lengthSeconds"?: number;
  "badges"?: Array<unknown>;
  [key: string]: unknown;
}>;
  "continuationToken"?: string;
  [key: string]: unknown;
};

export type GetV1YoutubeChannelCommunityPostsParams = {
  "channelId"?: string;
  "handle"?: string;
  "continuationToken"?: string;
};

export type GetV1YoutubeChannelCommunityPostsResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "posts"?: Array<{
  "id"?: string;
  "url"?: string;
  "channel"?: {
  "id"?: string;
  "title"?: string;
  "url"?: string;
  "handle"?: string;
  [key: string]: unknown;
};
  "content"?: string;
  "image"?: string;
  "images"?: Array<string>;
  "likeCountText"?: string;
  "likeCount"?: number;
  "publishedTimeText"?: string;
  "publishedTime"?: string;
  "video"?: {
  "id"?: string;
  "title"?: string;
  "thumbnail"?: string;
  "url"?: string;
  "viewCountText"?: string;
  "viewCountInt"?: number;
  "publishedTimeText"?: string;
  "lengthText"?: string;
  "lengthSeconds"?: number;
  [key: string]: unknown;
};
  [key: string]: unknown;
}>;
  "continuationToken"?: string;
  [key: string]: unknown;
};

export type GetV1YoutubeChannelShortsParams = {
  "handle"?: string;
  "channelId"?: string;
  "sort"?: "newest" | "popular";
  "continuationToken"?: string;
};

export type GetV1YoutubeChannelShortsResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "videos"?: Array<unknown>;
  "channels"?: Array<unknown>;
  "playlists"?: Array<unknown>;
  "shorts"?: Array<{
  "type"?: string;
  "id"?: string;
  "url"?: string;
  "title"?: string;
  "thumbnail"?: string;
  "viewCountText"?: string;
  "viewCountInt"?: number;
  "description"?: string;
  "commentCountText"?: string;
  "commentCountInt"?: number;
  "likeCountInt"?: number;
  "likeCountText"?: string;
  "publishDate"?: string;
  "genre"?: string;
  "durationMs"?: number;
  "durationFormatted"?: string;
  [key: string]: unknown;
}>;
  "shelves"?: Array<unknown>;
  "lives"?: Array<unknown>;
  "continuationToken"?: string;
  [key: string]: unknown;
};

export type GetV1YoutubeVideoParams = {
  "url": string;
  "language"?: string;
  "cache_max_age"?: "1d" | "3d" | "7d" | "14d" | "30d";
};

export type GetV1YoutubeVideoResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "id"?: string;
  "thumbnail"?: string;
  "url"?: string;
  "publishDate"?: string;
  "type"?: string;
  "title"?: string;
  "description"?: unknown;
  "descriptionLinks"?: Array<unknown>;
  "commentCountText"?: string;
  "commentCountInt"?: number;
  "likeCountText"?: string;
  "likeCountInt"?: number;
  "viewCountText"?: string;
  "viewCountInt"?: number;
  "publishDateText"?: string;
  "collaborators"?: Array<unknown>;
  "channel"?: {
  "id"?: string;
  "url"?: string;
  "handle"?: string;
  "title"?: string;
  [key: string]: unknown;
};
  "chapters"?: Array<unknown>;
  "watchNextVideos"?: Array<{
  "id"?: string;
  "title"?: string;
  "thumbnail"?: string;
  "channel"?: {
  "title"?: string;
  "url"?: string;
  "handle"?: string;
  "id"?: string;
  [key: string]: unknown;
};
  "publishedTimeText"?: string;
  "publishedTime"?: string;
  "publishDateText"?: string;
  "publishDate"?: string;
  "viewCountText"?: string;
  "viewCountInt"?: number;
  "lengthText"?: string;
  "lengthInSeconds"?: number;
  "videoUrl"?: string;
  [key: string]: unknown;
}>;
  "keywords"?: Array<unknown>;
  "genre"?: string;
  "durationMs"?: number;
  "durationFormatted"?: string;
  "isPaidPromotion"?: boolean;
  "most_replayed"?: unknown;
  "captionTracks"?: Array<{
  "baseUrl"?: string;
  "name"?: {
  "simpleText"?: string;
  [key: string]: unknown;
};
  "vssId"?: string;
  "languageCode"?: string;
  "kind"?: string;
  "isTranslatable"?: boolean;
  "trackName"?: string;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};

export type GetV1YoutubeVideoTranscriptParams = {
  "url": string;
  "language"?: string;
  "cache_max_age"?: "1d" | "3d" | "7d" | "14d" | "30d";
};

export type GetV1YoutubeVideoTranscriptResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "videoId"?: string;
  "type"?: string;
  "url"?: string;
  "transcript"?: Array<{
  "text"?: string;
  "startMs"?: string;
  "endMs"?: string;
  "startTimeText"?: string;
  [key: string]: unknown;
}>;
  "transcript_only_text"?: string;
  "language"?: string;
  [key: string]: unknown;
};

export type GetV1YoutubeVideoSponsorsParams = {
  "url": string;
  "language"?: string;
};

export type GetV1YoutubeVideoSponsorsResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "video"?: {
  "id"?: string;
  "url"?: string;
  "title"?: string;
  "channel"?: {
  "id"?: string;
  "url"?: string;
  "handle"?: string;
  "title"?: string;
  [key: string]: unknown;
};
  "isPaidPromotion"?: boolean;
  [key: string]: unknown;
};
  "suspectedSponsors"?: Array<{
  "name"?: string;
  "website"?: string;
  "confidence"?: string;
  "evidence"?: Array<{
  "source"?: string;
  "text"?: string;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
}>;
  "sponsorDetection"?: {
  "status"?: string;
  "methods"?: Array<string>;
  "transcriptAvailable"?: boolean;
  "note"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
};

export type GetV1YoutubeSearchParams = {
  "query": string;
  "uploadDate"?: "today" | "this_week" | "this_month" | "this_year";
  "sortBy"?: "relevance" | "popular";
  "type"?: "videos" | "shorts" | "channels" | "playlists";
  "duration"?: "under_3_min" | "between_3_and_20_min" | "over_20_min";
  "region"?: string;
  "continuationToken"?: string;
  "includeExtras"?: string;
};

export type GetV1YoutubeSearchResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "videos"?: Array<({
  "type"?: string;
  "id"?: string;
  "url"?: string;
  "title"?: string;
  "thumbnail"?: string;
  "channel"?: {
  "id"?: string;
  "title"?: string;
  "handle"?: string;
  "thumbnail"?: string;
  [key: string]: unknown;
};
  "viewCountText"?: string;
  "viewCountInt"?: number;
  "publishedTimeText"?: string;
  "publishedTime"?: string;
  "lengthText"?: string;
  "lengthSeconds"?: number;
  "badges"?: Array<unknown>;
  [key: string]: unknown;
}) | ({
  "type"?: string;
  "id"?: string;
  "url"?: string;
  "title"?: string;
  "thumbnail"?: string;
  "channel"?: {
  "id"?: string;
  "title"?: string;
  "handle"?: string;
  "thumbnail"?: string;
  [key: string]: unknown;
};
  "viewCountText"?: string;
  "viewCountInt"?: number;
  "publishedTimeText"?: string;
  "publishedTime"?: string;
  "lengthText"?: string;
  "lengthSeconds"?: number;
  "badges"?: Array<string>;
  [key: string]: unknown;
})>;
  "channels"?: Array<unknown>;
  "playlists"?: Array<unknown>;
  "shorts"?: Array<{
  "type"?: string;
  "id"?: string;
  "url"?: string;
  "title"?: string;
  "thumbnail"?: string;
  "channel"?: {
  "id"?: string;
  "title"?: string;
  "handle"?: string;
  "thumbnail"?: string;
  [key: string]: unknown;
};
  "viewCountText"?: string;
  "viewCountInt"?: number;
  "publishedTimeText"?: string;
  "publishedTime"?: string;
  "lengthText"?: string;
  "lengthSeconds"?: number;
  "badges"?: Array<unknown>;
  [key: string]: unknown;
}>;
  "shelves"?: Array<{
  "type"?: string;
  "title"?: string;
  "items"?: Array<{
  "type"?: string;
  "id"?: string;
  "url"?: string;
  "title"?: string;
  "thumbnail"?: string;
  "viewCountText"?: string;
  "viewCountInt"?: number;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
}>;
  "lives"?: Array<unknown>;
  "continuationToken"?: string;
  [key: string]: unknown;
};

export type GetV1YoutubeSearchTypeaheadParams = {
  "query": string;
};

export type GetV1YoutubeSearchTypeaheadResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "data"?: {
  "query"?: string;
  "suggestions"?: Array<({
  "text"?: string;
  "type"?: string;
  "channel"?: {
  "id"?: string;
  "handle"?: string;
  "name"?: string;
  "thumbnailUrl"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
}) | ({
  "text"?: string;
  "type"?: string;
  [key: string]: unknown;
})>;
  [key: string]: unknown;
};
  [key: string]: unknown;
};

export type GetV1YoutubeSearchHashtagParams = {
  "hashtag": string;
  "continuationToken"?: string;
  "type"?: "all" | "shorts";
};

export type GetV1YoutubeSearchHashtagResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "videos"?: Array<{
  "type"?: string;
  "id"?: string;
  "url"?: string;
  "title"?: string;
  "description"?: string;
  "thumbnail"?: string;
  "channel"?: {
  "id"?: string;
  "title"?: string;
  "thumbnail"?: string;
  [key: string]: unknown;
};
  "viewCountText"?: string;
  "viewCountInt"?: number;
  "publishedTimeText"?: string;
  "publishedTime"?: string;
  "lengthText"?: string;
  "lengthSeconds"?: number;
  "badges"?: Array<unknown>;
  [key: string]: unknown;
}>;
  "continuationToken"?: string;
  [key: string]: unknown;
};

export type GetV1YoutubeVideoCommentsParams = {
  "url": string;
  "continuationToken"?: string;
  "order"?: "top" | "newest";
};

export type GetV1YoutubeVideoCommentsResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "comments"?: Array<{
  "id"?: string;
  "content"?: string;
  "publishedTimeText"?: string;
  "publishedTime"?: string;
  "replyLevel"?: number;
  "author"?: {
  "name"?: string;
  "channelId"?: string;
  "isVerified"?: boolean;
  "isCreator"?: boolean;
  "avatarUrl"?: string;
  "channelUrl"?: string;
  [key: string]: unknown;
};
  "engagement"?: {
  "likes"?: number;
  "replies"?: number;
  [key: string]: unknown;
};
  "repliesContinuationToken"?: string;
  [key: string]: unknown;
}>;
  "continuationToken"?: string;
  [key: string]: unknown;
};

export type GetV1YoutubeVideoCommentRepliesParams = {
  "continuationToken": string;
};

export type GetV1YoutubeVideoCommentRepliesResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "comments"?: Array<{
  "id"?: string;
  "content"?: string;
  "publishedTimeText"?: string;
  "publishedTime"?: string;
  "replyLevel"?: number;
  "author"?: {
  "name"?: string;
  "channelId"?: string;
  "isVerified"?: boolean;
  "isCreator"?: boolean;
  "avatarUrl"?: string;
  "channelUrl"?: string;
  [key: string]: unknown;
};
  "engagement"?: {
  "likes"?: number;
  "replies"?: number;
  [key: string]: unknown;
};
  [key: string]: unknown;
}>;
  "continuationToken"?: string;
  [key: string]: unknown;
};

export type GetV1YoutubeShortsTrendingParams = Record<string, never>;

export type GetV1YoutubeShortsTrendingResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "shorts"?: Array<({
  "id"?: string;
  "thumbnail"?: string;
  "url"?: string;
  "title"?: string;
  "description"?: unknown;
  "commentCountText"?: string;
  "commentCountInt"?: number;
  "likeCountText"?: string;
  "likeCountInt"?: number;
  "viewCountText"?: string;
  "viewCountInt"?: number;
  "publishDateText"?: string;
  "publishDate"?: string;
  "channel"?: {
  "id"?: string;
  "url"?: string;
  "handle"?: string;
  "title"?: string;
  [key: string]: unknown;
};
  "chapters"?: Array<unknown>;
  "keywords"?: Array<string>;
  "durationMs"?: number;
  "durationFormatted"?: string;
  [key: string]: unknown;
}) | ({
  "id"?: string;
  "thumbnail"?: string;
  "url"?: string;
  "title"?: string;
  "description"?: string;
  "commentCountText"?: string;
  "commentCountInt"?: number;
  "likeCountInt"?: unknown;
  "viewCountText"?: string;
  "viewCountInt"?: number;
  "publishDateText"?: string;
  "publishDate"?: string;
  "channel"?: {
  "id"?: string;
  "url"?: string;
  "handle"?: string;
  "title"?: string;
  [key: string]: unknown;
};
  "chapters"?: Array<unknown>;
  "keywords"?: Array<string>;
  "durationMs"?: number;
  "durationFormatted"?: string;
  [key: string]: unknown;
})>;
  [key: string]: unknown;
};

export type GetV1YoutubePlaylistParams = {
  "playlist_id": string;
};

export type GetV1YoutubePlaylistResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "title"?: string;
  "owner"?: {
  "id"?: string;
  "name"?: string;
  "url"?: string;
  "handle"?: string;
  [key: string]: unknown;
};
  "totalVideos"?: number;
  "videos"?: Array<{
  "id"?: string;
  "title"?: string;
  "thumbnail"?: string;
  "url"?: string;
  "lengthText"?: string;
  "lengthSeconds"?: number;
  "channel"?: {
  "title"?: string;
  "url"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};

export type GetV1YoutubeCommunityPostParams = {
  "url": string;
};

export type GetV1YoutubeCommunityPostResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "id"?: string;
  "channel"?: {
  "id"?: string;
  "title"?: string;
  "url"?: string;
  "handle"?: string;
  [key: string]: unknown;
};
  "content"?: string;
  "images"?: Array<string>;
  "likeCount"?: number;
  "publishedTimeText"?: string;
  "publishedTime"?: string;
  "video"?: unknown;
  [key: string]: unknown;
};

export type GetV1RumbleSearchParams = {
  "query": string;
  "cursor"?: string;
};

export type GetV1RumbleSearchResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "query"?: string;
  "videos"?: Array<{
  "id"?: string;
  "url"?: string;
  "title"?: string;
  "thumbnail"?: string;
  "duration"?: string;
  "publishedAt"?: string;
  "publishedText"?: string;
  "viewCountText"?: string;
  "viewCountInt"?: number;
  "channel"?: {
  "name"?: string;
  "url"?: string;
  "handle"?: string;
  [key: string]: unknown;
};
  "type"?: string;
  [key: string]: unknown;
}>;
  "channels"?: Array<unknown>;
  "playlists"?: Array<unknown>;
  "shorts"?: Array<{
  "id"?: string;
  "url"?: string;
  "title"?: string;
  "thumbnail"?: string;
  "duration"?: unknown;
  "publishedAt"?: string;
  "publishedText"?: string;
  "viewCountText"?: string;
  "viewCountInt"?: number;
  "channel"?: {
  "name"?: string;
  "url"?: string;
  "handle"?: string;
  [key: string]: unknown;
};
  "type"?: string;
  [key: string]: unknown;
}>;
  "lives"?: Array<unknown>;
  "cursor"?: number;
  [key: string]: unknown;
};

export type GetV1RumbleChannelVideosParams = {
  "handle"?: string;
  "url"?: string;
  "cursor"?: string;
};

export type GetV1RumbleChannelVideosResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "channel"?: {
  "name"?: string;
  "url"?: string;
  "handle"?: string;
  [key: string]: unknown;
};
  "videos"?: Array<{
  "id"?: string;
  "url"?: string;
  "title"?: string;
  "thumbnail"?: string;
  "duration"?: string;
  "publishedAt"?: string;
  "publishedText"?: string;
  "viewCountText"?: string;
  "viewCountInt"?: number;
  "type"?: string;
  [key: string]: unknown;
}>;
  "shorts"?: Array<unknown>;
  "cursor"?: number;
  [key: string]: unknown;
};

export type GetV1RumbleVideoParams = {
  "url": string;
};

export type GetV1RumbleVideoResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "id"?: string;
  "numericId"?: number;
  "embedId"?: string;
  "url"?: string;
  "embedUrl"?: string;
  "title"?: string;
  "description"?: string;
  "thumbnail"?: string;
  "duration"?: number;
  "publishedAt"?: string;
  "viewCountText"?: string;
  "viewCountInt"?: number;
  "likeCount"?: number;
  "dislikeCount"?: number;
  "width"?: number;
  "height"?: number;
  "channel"?: {
  "name"?: string;
  "url"?: string;
  "handle"?: string;
  [key: string]: unknown;
};
  "captions"?: {
  "en-auto"?: {
  "language"?: string;
  "path"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "media"?: {
  "tar"?: {
  "240"?: {
  "url"?: string;
  "meta"?: {
  "bitrate"?: number;
  "size"?: number;
  "w"?: number;
  "h"?: number;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "360"?: {
  "url"?: string;
  "meta"?: {
  "bitrate"?: number;
  "size"?: number;
  "w"?: number;
  "h"?: number;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "480"?: {
  "url"?: string;
  "meta"?: {
  "bitrate"?: number;
  "size"?: number;
  "w"?: number;
  "h"?: number;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "720"?: {
  "url"?: string;
  "meta"?: {
  "bitrate"?: number;
  "size"?: number;
  "w"?: number;
  "h"?: number;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "timeline"?: {
  "180"?: {
  "url"?: string;
  "meta"?: {
  "bitrate"?: number;
  "size"?: number;
  "w"?: number;
  "h"?: number;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "audio"?: {
  "192"?: {
  "url"?: string;
  "meta"?: {
  "bitrate"?: number;
  "size"?: number;
  "w"?: number;
  "h"?: number;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "hls"?: {
  "auto"?: {
  "url"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "shareUrl"?: string;
  "isLive"?: boolean;
  [key: string]: unknown;
};

export type GetV1RumbleVideoTranscriptParams = {
  "url": string;
};

export type GetV1RumbleVideoTranscriptResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "id"?: string;
  "url"?: string;
  "language"?: string;
  "transcript"?: string;
  [key: string]: unknown;
};

export type GetV1RumbleVideoCommentsParams = {
  "url": string;
};

export type GetV1RumbleVideoCommentsResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "id"?: string;
  "numericId"?: number;
  "embedId"?: string;
  "url"?: string;
  "comments"?: Array<({
  "id"?: string;
  "text"?: string;
  "createdAt"?: string;
  "createdAtText"?: string;
  "likeCount"?: number;
  "dislikeCount"?: number;
  "replyCount"?: number;
  "author"?: {
  "name"?: string;
  "url"?: string;
  "handle"?: string;
  "avatar"?: unknown;
  [key: string]: unknown;
};
  [key: string]: unknown;
}) | ({
  "id"?: string;
  "text"?: string;
  "createdAt"?: string;
  "createdAtText"?: string;
  "likeCount"?: number;
  "dislikeCount"?: number;
  "replyCount"?: unknown;
  "author"?: {
  "name"?: string;
  "url"?: string;
  "handle"?: string;
  "avatar"?: unknown;
  [key: string]: unknown;
};
  [key: string]: unknown;
})>;
  [key: string]: unknown;
};

export type GetV1LinkedinProfileParams = {
  "url": string;
};

export type GetV1LinkedinProfileResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "name"?: string;
  "image"?: string;
  "location"?: string;
  "followers"?: number;
  "connections"?: string;
  "about"?: string;
  "recentPosts"?: Array<{
  "title"?: string;
  "activityType"?: string;
  "link"?: string;
  "image"?: string;
  [key: string]: unknown;
}>;
  "experience"?: Array<({
  "@type"?: string;
  "name"?: string;
  "url"?: string;
  "location"?: string;
  "member"?: {
  "@type"?: string;
  "description"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
}) | ({
  "@type"?: string;
  "name"?: string;
  "member"?: {
  "@type"?: string;
  "description"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
})>;
  "articles"?: Array<{
  "headline"?: string;
  "author"?: string;
  "datePublished"?: string;
  "image"?: string;
  "articleBody"?: string;
  [key: string]: unknown;
}>;
  "activity"?: Array<{
  "title"?: string;
  "activityType"?: string;
  "link"?: string;
  "image"?: string;
  [key: string]: unknown;
}>;
  "education"?: Array<{
  "@type"?: string;
  "name"?: string;
  "url"?: string;
  "member"?: {
  "@type"?: string;
  "startDate"?: number;
  "endDate"?: number;
  [key: string]: unknown;
};
  [key: string]: unknown;
}>;
  "publications"?: Array<{
  "name"?: string;
  "url"?: string;
  [key: string]: unknown;
}>;
  "projects"?: Array<{
  "name"?: string;
  "url"?: string;
  "dateRange"?: string;
  "description"?: string;
  "contributors"?: Array<{
  "name"?: string;
  "link"?: string;
  "image"?: string;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
}>;
  "recommendations"?: Array<{
  "name"?: string;
  "link"?: string;
  "image"?: string;
  "text"?: string;
  [key: string]: unknown;
}>;
  "similarProfiles"?: Array<{
  "link"?: string;
  "name"?: string;
  "image"?: string;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};

export type GetV1LinkedinCompanyParams = {
  "url": string;
};

export type GetV1LinkedinCompanyResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "id"?: string;
  "name"?: string;
  "description"?: string;
  "location"?: {
  "city"?: string;
  "state"?: string;
  "country"?: string;
  [key: string]: unknown;
};
  "employeeCount"?: number;
  "website"?: string;
  "logo"?: string;
  "coverImage"?: string;
  "slogan"?: string;
  "similarPages"?: Array<{
  "link"?: string;
  "name"?: string;
  "image"?: string;
  [key: string]: unknown;
}>;
  "industry"?: string;
  "size"?: string;
  "founded"?: number;
  "headquarters"?: string;
  "type"?: string;
  "specialties"?: Array<string>;
  "funding"?: {
  "numberOfRounds"?: number;
  "lastRound"?: {
  "type"?: string;
  "date"?: string;
  "amount"?: string;
  [key: string]: unknown;
};
  "investors"?: Array<{
  "name"?: string;
  "crunchbaseUrl"?: string;
  "image"?: string;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  "employees"?: Array<{
  "name"?: string;
  "title"?: string;
  "link"?: string;
  "image"?: string;
  [key: string]: unknown;
}>;
  "posts"?: Array<{
  "url"?: string;
  "datePublished"?: string;
  "text"?: string;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};

export type GetV1LinkedinCompanyPostsParams = {
  "url": string;
  "page"?: number;
};

export type GetV1LinkedinCompanyPostsResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "posts"?: Array<{
  "url"?: string;
  "id"?: string;
  "datePublished"?: string;
  "text"?: string;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};

export type GetV1LinkedinSearchPostsParams = {
  "query": string;
  "date_posted"?: "last-hour" | "last-day" | "last-week" | "last-month" | "last-year";
  "cursor"?: string;
};

export type GetV1LinkedinSearchPostsResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "query"?: string;
  "posts"?: Array<{
  "url"?: string;
  "datePublished"?: string;
  "description"?: string;
  "media"?: string;
  "images"?: Array<string>;
  "image"?: string;
  "author"?: {
  "name"?: string;
  "url"?: string;
  "image"?: string;
  "followers"?: number;
  [key: string]: unknown;
};
  "comments"?: Array<{
  "author"?: string;
  "text"?: string;
  "linkedinUrl"?: string;
  [key: string]: unknown;
}>;
  "likeCount"?: number;
  "commentCount"?: number;
  [key: string]: unknown;
}>;
  "cursor"?: string;
  [key: string]: unknown;
};

export type GetV1LinkedinPostParams = {
  "url": string;
};

export type GetV1LinkedinPostResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "url"?: string;
  "name"?: string;
  "headline"?: string;
  "commentCount"?: number;
  "likeCount"?: number;
  "datePublished"?: string;
  "description"?: string;
  "author"?: {
  "name"?: string;
  "url"?: string;
  "followers"?: number;
  [key: string]: unknown;
};
  "comments"?: Array<{
  "author"?: string;
  "text"?: string;
  "linkedinUrl"?: string;
  [key: string]: unknown;
}>;
  "moreArticles"?: Array<{
  "link"?: string;
  "title"?: string;
  "datePublished"?: string;
  "description"?: string;
  "reactionCount"?: number;
  "commentCount"?: number;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};

export type GetV1LinkedinPostTranscriptParams = {
  "url": string;
};

export type GetV1LinkedinPostTranscriptResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "url"?: string;
  "transcript"?: string;
  "transcriptNotAvailable"?: boolean;
  [key: string]: unknown;
};

export type GetV1FacebookProfileParams = {
  "url": string;
  "get_business_hours"?: string;
  "include_gated_profile"?: string;
  "cache_max_age"?: "1d" | "3d" | "7d" | "14d" | "30d";
};

export type GetV1FacebookProfileResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "adLibrary"?: {
  "adStatus"?: string;
  "pageId"?: string;
  [key: string]: unknown;
};
  "creationDate"?: string;
  "businessHours"?: Array<({
  "monday"?: {
  "open"?: unknown;
  "close"?: unknown;
  "intervals"?: Array<unknown>;
  "fullText"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
}) | ({
  "tuesday"?: {
  "open"?: string;
  "close"?: string;
  "intervals"?: Array<{
  "open"?: string;
  "close"?: string;
  [key: string]: unknown;
}>;
  "fullText"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
}) | ({
  "wednesday"?: {
  "open"?: string;
  "close"?: string;
  "intervals"?: Array<{
  "open"?: string;
  "close"?: string;
  [key: string]: unknown;
}>;
  "fullText"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
}) | ({
  "thursday"?: {
  "open"?: string;
  "close"?: string;
  "intervals"?: Array<{
  "open"?: string;
  "close"?: string;
  [key: string]: unknown;
}>;
  "fullText"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
}) | ({
  "friday"?: {
  "open"?: string;
  "close"?: string;
  "intervals"?: Array<{
  "open"?: string;
  "close"?: string;
  [key: string]: unknown;
}>;
  "fullText"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
}) | ({
  "saturday"?: {
  "open"?: string;
  "close"?: string;
  "intervals"?: Array<{
  "open"?: string;
  "close"?: string;
  [key: string]: unknown;
}>;
  "fullText"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
}) | ({
  "sunday"?: {
  "open"?: string;
  "close"?: string;
  "intervals"?: Array<{
  "open"?: string;
  "close"?: string;
  [key: string]: unknown;
}>;
  "fullText"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
})>;
  "id"?: string;
  "isPrivate"?: boolean;
  "name"?: string;
  "url"?: string;
  "gender"?: string;
  "coverPhoto"?: {
  "focus"?: {
  "x"?: number;
  "y"?: number;
  [key: string]: unknown;
};
  "photo"?: {
  "id"?: string;
  "image"?: {
  "uri"?: string;
  "width"?: number;
  "height"?: number;
  [key: string]: unknown;
};
  "viewer_image"?: {
  "height"?: number;
  "width"?: number;
  [key: string]: unknown;
};
  "blurred_image"?: {
  "uri"?: string;
  "width"?: number;
  "height"?: number;
  [key: string]: unknown;
};
  "url"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "isBusinessPageActive"?: boolean;
  "profilePhoto"?: {
  "url"?: string;
  "viewer_image"?: {
  "height"?: number;
  "width"?: number;
  [key: string]: unknown;
};
  "id"?: string;
  [key: string]: unknown;
};
  "profilePicLarge"?: string;
  "profilePicMedium"?: string;
  "profilePicSmall"?: string;
  "pageIntro"?: string;
  "category"?: string;
  "address"?: string;
  "email"?: string;
  "links"?: Array<unknown>;
  "phone"?: string;
  "website"?: string;
  "services"?: string;
  "priceRange"?: string;
  "rating"?: string;
  "ratingCount"?: unknown;
  "likeCount"?: number;
  "talkingAboutCount"?: number;
  "followerCount"?: number;
  [key: string]: unknown;
};

export type GetV1FacebookProfileReelsParams = {
  "url": string;
  "next_page_id"?: string;
  "cursor"?: string;
};

export type GetV1FacebookProfileReelsResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "reels"?: Array<({
  "id"?: string;
  "post_id"?: string;
  "creation_time"?: string;
  "url"?: string;
  "view_count"?: number;
  "feedback_id"?: string;
  "description"?: string;
  "video_id"?: string;
  "thumbnail"?: string;
  "play_time_in_ms"?: number;
  "video_url"?: string;
  "music"?: {
  "id"?: string;
  "track_title"?: string;
  [key: string]: unknown;
};
  "author"?: {
  "id"?: string;
  "name"?: string;
  "is_verified"?: boolean;
  "url"?: string;
  "image"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
}) | ({
  "id"?: string;
  "post_id"?: string;
  "creation_time"?: string;
  "url"?: string;
  "view_count"?: number;
  "feedback_id"?: string;
  "video_id"?: string;
  "thumbnail"?: string;
  "play_time_in_ms"?: number;
  "video_url"?: string;
  "music"?: {
  "id"?: string;
  "track_title"?: string;
  [key: string]: unknown;
};
  "author"?: {
  "id"?: string;
  "name"?: string;
  "is_verified"?: boolean;
  "url"?: string;
  "image"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
})>;
  "cursor"?: string;
  "next_page_id"?: string;
  [key: string]: unknown;
};

export type GetV1FacebookProfilePhotosParams = {
  "url": string;
  "next_page_id"?: string;
  "cursor"?: string;
};

export type GetV1FacebookProfilePhotosResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "photos"?: Array<{
  "id"?: string;
  "photo_id"?: string;
  "accessibility_caption"?: string;
  "immersive_photo_encodings"?: Array<unknown>;
  "viewer_image"?: {
  "uri"?: string;
  "height"?: number;
  "width"?: number;
  [key: string]: unknown;
};
  "photo_cix_screen"?: unknown;
  "thumbnail"?: string;
  "url"?: string;
  [key: string]: unknown;
}>;
  "cursor"?: string;
  "next_page_id"?: string;
  [key: string]: unknown;
};

export type GetV1FacebookProfilePostsParams = {
  "url"?: string;
  "pageId"?: string;
  "cursor"?: string;
};

export type GetV1FacebookProfilePostsResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "posts"?: Array<({
  "id"?: string;
  "text"?: string;
  "url"?: string;
  "permalink"?: string;
  "author"?: {
  "__typename"?: string;
  "name"?: string;
  "short_name"?: string;
  "id"?: string;
  [key: string]: unknown;
};
  "videoDetails"?: {
  "sdUrl"?: string;
  "hdUrl"?: string;
  "thumbnailUrl"?: string;
  [key: string]: unknown;
};
  "reactionCount"?: number;
  "commentCount"?: number;
  "videoViewCount"?: unknown;
  "publishTime"?: number;
  "topComments"?: Array<{
  "id"?: string;
  "text"?: string;
  "publishTime"?: number;
  "author"?: {
  "id"?: string;
  "name"?: string;
  "gender"?: string;
  "url"?: unknown;
  [key: string]: unknown;
};
  [key: string]: unknown;
}>;
  [key: string]: unknown;
}) | ({
  "id"?: string;
  "text"?: string;
  "url"?: string;
  "permalink"?: string;
  "author"?: {
  "__typename"?: string;
  "name"?: string;
  "short_name"?: string;
  "id"?: string;
  [key: string]: unknown;
};
  "reactionCount"?: number;
  "commentCount"?: number;
  "videoViewCount"?: unknown;
  "publishTime"?: number;
  "videoDetails"?: {
  "sdUrl"?: string;
  "hdUrl"?: string;
  "thumbnailUrl"?: string;
  [key: string]: unknown;
};
  "topComments"?: Array<{
  "id"?: string;
  "text"?: string;
  "publishTime"?: number;
  "author"?: {
  "id"?: string;
  "name"?: string;
  "gender"?: string;
  "url"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
}>;
  [key: string]: unknown;
}) | ({
  "id"?: string;
  "text"?: string;
  "url"?: string;
  "permalink"?: string;
  "author"?: {
  "__typename"?: string;
  "name"?: string;
  "short_name"?: string;
  "id"?: string;
  [key: string]: unknown;
};
  "reactionCount"?: number;
  "commentCount"?: number;
  "videoViewCount"?: number;
  "publishTime"?: number;
  "videoDetails"?: {
  "sdUrl"?: string;
  "hdUrl"?: string;
  "thumbnailUrl"?: string;
  [key: string]: unknown;
};
  "topComments"?: Array<{
  "id"?: string;
  "text"?: string;
  "publishTime"?: number;
  "author"?: {
  "id"?: string;
  "name"?: string;
  "gender"?: string;
  "url"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
}>;
  [key: string]: unknown;
})>;
  "cursor"?: string;
  [key: string]: unknown;
};

export type GetV1FacebookProfileEventsParams = {
  "url": string;
  "cursor"?: string;
};

export type GetV1FacebookProfileEventsResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "events"?: Array<{
  "id"?: string;
  "__typename"?: string;
  "name"?: string;
  "is_canceled"?: boolean;
  "event_creator"?: {
  "__typename"?: string;
  "__isEntity"?: string;
  "url"?: string;
  "name"?: string;
  "id"?: string;
  [key: string]: unknown;
};
  "event_place"?: {
  "__typename"?: string;
  "contextual_name"?: string;
  "location"?: {
  "reverse_geocode"?: {
  "city"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "__isNode"?: string;
  "id"?: string;
  [key: string]: unknown;
};
  "day_time_sentence"?: string;
  "url"?: string;
  "gif_cover_photo"?: unknown;
  "cover_video"?: unknown;
  "__isEntity"?: string;
  "event_kind"?: string;
  "is_happening_now"?: boolean;
  "is_online_or_detected_online"?: boolean;
  "is_past"?: boolean;
  "start_timestamp"?: number;
  [key: string]: unknown;
}>;
  "cursor"?: string;
  "has_next_page"?: boolean;
  "total_count"?: number;
  [key: string]: unknown;
};

export type GetV1FacebookPostParams = {
  "url": string;
  "cache_max_age"?: "1d" | "3d" | "7d" | "14d" | "30d";
};

export type GetV1FacebookPostResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "post_id"?: string;
  "like_count"?: number;
  "comment_count"?: number;
  "share_count"?: number;
  "view_count"?: number;
  "description"?: string;
  "creation_time"?: string;
  "feedback_id"?: string;
  "url"?: string;
  "image_url"?: unknown;
  "video"?: {
  "id"?: string;
  "sd_url"?: string;
  "hd_url"?: string;
  "height"?: number;
  "width"?: number;
  "length_in_second"?: number;
  "thumbnail"?: string;
  "captions_url"?: string;
  [key: string]: unknown;
};
  "author"?: {
  "id"?: string;
  "name"?: string;
  "is_verified"?: boolean;
  "url"?: string;
  "image"?: string;
  [key: string]: unknown;
};
  "music"?: {
  "id"?: string;
  "type"?: string;
  "track_title"?: string;
  "music_album_art"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
};

export type GetV1FacebookPostTranscriptParams = {
  "url": string;
  "cache_max_age"?: "1d" | "3d" | "7d" | "14d" | "30d";
};

export type GetV1FacebookPostTranscriptResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "transcript"?: string;
  [key: string]: unknown;
};

export type GetV1FacebookPostCommentsParams = {
  "url"?: string;
  "feedback_id"?: string;
  "cursor"?: string;
};

export type GetV1FacebookPostCommentsResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "comments"?: Array<{
  "id"?: string;
  "text"?: string;
  "created_at"?: string;
  "reply_count"?: number;
  "reaction_count"?: number;
  "reactions"?: {
  "thankful"?: number;
  "like"?: number;
  "love"?: number;
  "care"?: number;
  "haha"?: number;
  "wow"?: number;
  "sad"?: number;
  "anger"?: number;
  "pride"?: number;
  "confused"?: number;
  [key: string]: unknown;
};
  "author"?: {
  "id"?: string;
  "name"?: string;
  "gender"?: string;
  "short_name"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
}>;
  "cursor"?: string;
  "has_next_page"?: boolean;
  [key: string]: unknown;
};

export type GetV1FacebookPostCommentRepliesParams = {
  "feedback_id": string;
  "expansion_token": string;
  "cursor"?: string;
};

export type GetV1FacebookPostCommentRepliesResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "replies"?: Array<{
  "id"?: string;
  "text"?: string;
  "created_at"?: string;
  "reply_count"?: number;
  "reaction_count"?: number;
  "reactions"?: {
  "thankful"?: number;
  "like"?: number;
  "love"?: number;
  "care"?: number;
  "haha"?: number;
  "wow"?: number;
  "sad"?: number;
  "anger"?: number;
  "pride"?: number;
  "confused"?: number;
  [key: string]: unknown;
};
  "author"?: {
  "id"?: string;
  "name"?: string;
  "gender"?: string;
  "profile_picture"?: string;
  [key: string]: unknown;
};
  "feedback_id"?: string;
  "expansion_token"?: string;
  [key: string]: unknown;
}>;
  "cursor"?: string;
  "has_next_page"?: boolean;
  [key: string]: unknown;
};

export type GetV1FacebookGroupParams = {
  "url"?: string;
  "group_id"?: string;
};

export type GetV1FacebookGroupResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "id"?: string;
  "url"?: string;
  "name"?: string;
  "description"?: string;
  "privacy"?: {
  "label"?: string;
  "description"?: string;
  [key: string]: unknown;
};
  "visibility"?: {
  "label"?: string;
  "description"?: string;
  [key: string]: unknown;
};
  "categories"?: Array<{
  "id"?: string;
  "name"?: string;
  [key: string]: unknown;
}>;
  "created_at"?: string;
  "history_summary"?: string;
  "member_count"?: number;
  "member_count_text"?: string;
  "administrator_count"?: number;
  "moderator_count"?: number;
  "administrators"?: Array<{
  "id"?: string;
  "name"?: string;
  "url"?: string;
  "profile_picture_url"?: string;
  [key: string]: unknown;
}>;
  "moderators"?: Array<unknown>;
  "activity"?: {
  "posts_last_day"?: number;
  "posts_last_month"?: number;
  "new_members_text"?: string;
  [key: string]: unknown;
};
  "rules"?: Array<{
  "id"?: string;
  "title"?: string;
  "description"?: string;
  [key: string]: unknown;
}>;
  "about_info"?: Array<{
  "type"?: string;
  "label"?: string;
  "description"?: string;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};

export type GetV1FacebookGroupPostsParams = {
  "url"?: string;
  "group_id"?: string;
  "sort_by"?: "TOP_POSTS" | "RECENT_ACTIVITY" | "CHRONOLOGICAL" | "CHRONOLOGICAL_LISTINGS";
  "cursor"?: string;
};

export type GetV1FacebookGroupPostsResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "posts"?: Array<({
  "id"?: string;
  "text"?: unknown;
  "url"?: string;
  "permalink"?: string;
  "author"?: {
  "__typename"?: string;
  "name"?: string;
  "short_name"?: string;
  "id"?: string;
  [key: string]: unknown;
};
  "reactionCount"?: number;
  "commentCount"?: number;
  "videoViewCount"?: unknown;
  "publishTime"?: number;
  "videoDetails"?: {
  "sdUrl"?: string;
  "hdUrl"?: string;
  "thumbnailUrl"?: string;
  [key: string]: unknown;
};
  "topComments"?: Array<{
  "id"?: string;
  "text"?: string;
  "publishTime"?: number;
  "author"?: {
  "id"?: string;
  "name"?: string;
  "gender"?: string;
  "url"?: unknown;
  [key: string]: unknown;
};
  [key: string]: unknown;
}>;
  [key: string]: unknown;
}) | ({
  "id"?: string;
  "text"?: unknown;
  "url"?: string;
  "permalink"?: string;
  "author"?: {
  "__typename"?: string;
  "name"?: string;
  "short_name"?: string;
  "id"?: string;
  [key: string]: unknown;
};
  "reactionCount"?: number;
  "commentCount"?: number;
  "videoViewCount"?: unknown;
  "publishTime"?: number;
  "videoDetails"?: {
  "sdUrl"?: string;
  "hdUrl"?: string;
  "thumbnailUrl"?: string;
  [key: string]: unknown;
};
  "topComments"?: Array<{
  "id"?: string;
  "text"?: string;
  "publishTime"?: number;
  "author"?: {
  "id"?: string;
  "name"?: string;
  "gender"?: string;
  "url"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
}>;
  [key: string]: unknown;
})>;
  "cursor"?: string;
  [key: string]: unknown;
};

export type GetV1GithubUserParams = {
  "handle"?: string;
  "url"?: string;
};

export type GetV1GithubUserResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "id"?: number;
  "node_id"?: string;
  "login"?: string;
  "name"?: string;
  "company"?: string;
  "blog"?: string;
  "location"?: string;
  "email"?: unknown;
  "bio"?: unknown;
  "twitter_username"?: unknown;
  "avatar_url"?: string;
  "url"?: string;
  "type"?: string;
  "site_admin"?: boolean;
  "public_repos"?: number;
  "public_gists"?: number;
  "followers"?: number;
  "following"?: number;
  "created_at"?: string;
  "updated_at"?: string;
  [key: string]: unknown;
};

export type GetV1GithubUserRepositoriesParams = {
  "handle"?: string;
  "url"?: string;
  "type"?: "owner" | "all" | "member";
  "sort"?: "created" | "updated" | "pushed" | "full_name";
  "direction"?: "asc" | "desc";
  "cursor"?: number;
};

export type GetV1GithubUserRepositoriesResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "repositories"?: Array<({
  "id"?: number;
  "node_id"?: string;
  "name"?: string;
  "full_name"?: string;
  "owner"?: {
  "id"?: number;
  "login"?: string;
  "avatar_url"?: string;
  "url"?: string;
  "type"?: string;
  [key: string]: unknown;
};
  "private"?: boolean;
  "url"?: string;
  "description"?: string;
  "fork"?: boolean;
  "homepage"?: string;
  "language"?: string;
  "forks_count"?: number;
  "stars_count"?: number;
  "watchers_count"?: number;
  "size"?: number;
  "default_branch"?: string;
  "open_issues_count"?: number;
  "topics"?: Array<string>;
  "license"?: {
  "key"?: string;
  "name"?: string;
  "spdx_id"?: string;
  [key: string]: unknown;
};
  "archived"?: boolean;
  "disabled"?: boolean;
  "visibility"?: string;
  "pushed_at"?: string;
  "created_at"?: string;
  "updated_at"?: string;
  [key: string]: unknown;
}) | ({
  "id"?: number;
  "node_id"?: string;
  "name"?: string;
  "full_name"?: string;
  "owner"?: {
  "id"?: number;
  "login"?: string;
  "avatar_url"?: string;
  "url"?: string;
  "type"?: string;
  [key: string]: unknown;
};
  "private"?: boolean;
  "url"?: string;
  "description"?: string;
  "fork"?: boolean;
  "homepage"?: string;
  "language"?: string;
  "forks_count"?: number;
  "stars_count"?: number;
  "watchers_count"?: number;
  "size"?: number;
  "default_branch"?: string;
  "open_issues_count"?: number;
  "topics"?: Array<unknown>;
  "license"?: unknown;
  "archived"?: boolean;
  "disabled"?: boolean;
  "visibility"?: string;
  "pushed_at"?: string;
  "created_at"?: string;
  "updated_at"?: string;
  [key: string]: unknown;
})>;
  "cursor"?: number;
  [key: string]: unknown;
};

export type GetV1GithubUserPullRequestsParams = {
  "handle": string;
  "since"?: string;
  "until"?: string;
  "cursor"?: number;
};

export type GetV1GithubUserPullRequestsResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "pull_requests"?: Array<{
  "title"?: string;
  "repo"?: string;
  "state"?: string;
  "created_at"?: string;
  "url"?: string;
  [key: string]: unknown;
}>;
  "cursor"?: number;
  "has_more"?: boolean;
  [key: string]: unknown;
};

export type GetV1GithubUserActivityParams = {
  "handle"?: string;
  "url"?: string;
  "year"?: number;
  "cursor"?: number;
};

export type GetV1GithubUserActivityResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "username"?: string;
  "year"?: number;
  "month"?: string;
  "activity"?: Array<({
  "summary"?: string;
  "details"?: Array<{
  "text"?: string;
  "repository"?: {
  "text"?: string;
  "url"?: string;
  [key: string]: unknown;
};
  "links"?: Array<{
  "text"?: string;
  "url"?: string;
  [key: string]: unknown;
}>;
  "language"?: unknown;
  "date_text"?: unknown;
  "date_description"?: unknown;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
}) | ({
  "summary"?: string;
  "details"?: Array<{
  "text"?: string;
  "repository"?: {
  "text"?: string;
  "url"?: string;
  [key: string]: unknown;
};
  "links"?: Array<{
  "text"?: string;
  "url"?: string;
  [key: string]: unknown;
}>;
  "language"?: string;
  "date_text"?: string;
  "date_description"?: string;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
}) | ({
  "summary"?: string;
  "details"?: Array<unknown>;
  [key: string]: unknown;
})>;
  "no_activity"?: boolean;
  "message"?: unknown;
  "cursor"?: number;
  [key: string]: unknown;
};

export type GetV1GithubUserFollowersParams = {
  "handle"?: string;
  "url"?: string;
  "cursor"?: number;
};

export type GetV1GithubUserFollowersResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "followers"?: Array<{
  "id"?: number;
  "node_id"?: string;
  "login"?: string;
  "avatar_url"?: string;
  "url"?: string;
  "type"?: string;
  "site_admin"?: boolean;
  [key: string]: unknown;
}>;
  "cursor"?: number;
  [key: string]: unknown;
};

export type GetV1GithubUserFollowingParams = {
  "handle"?: string;
  "url"?: string;
  "cursor"?: number;
};

export type GetV1GithubUserFollowingResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "following"?: Array<{
  "id"?: number;
  "node_id"?: string;
  "login"?: string;
  "avatar_url"?: string;
  "url"?: string;
  "type"?: string;
  "site_admin"?: boolean;
  [key: string]: unknown;
}>;
  "cursor"?: number;
  [key: string]: unknown;
};

export type GetV1GithubUserContributionsParams = {
  "handle"?: string;
  "url"?: string;
  "year"?: number;
};

export type GetV1GithubUserContributionsResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "contributions"?: {
  "username"?: string;
  "year"?: number;
  "total_contributions"?: number;
  "days"?: Array<{
  "date"?: string;
  "contribution_count"?: number;
  "color"?: unknown;
  "intensity"?: number;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  [key: string]: unknown;
};

export type GetV1GithubRepositoryParams = {
  "url": string;
};

export type GetV1GithubRepositoryResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "repository"?: {
  "id"?: number;
  "node_id"?: string;
  "name"?: string;
  "full_name"?: string;
  "owner"?: {
  "id"?: number;
  "login"?: string;
  "avatar_url"?: string;
  "url"?: string;
  "type"?: string;
  [key: string]: unknown;
};
  "private"?: boolean;
  "url"?: string;
  "description"?: string;
  "fork"?: boolean;
  "homepage"?: string;
  "language"?: string;
  "forks_count"?: number;
  "stars_count"?: number;
  "watchers_count"?: number;
  "size"?: number;
  "default_branch"?: string;
  "open_issues_count"?: number;
  "topics"?: Array<unknown>;
  "license"?: {
  "key"?: string;
  "name"?: string;
  "spdx_id"?: string;
  [key: string]: unknown;
};
  "archived"?: boolean;
  "disabled"?: boolean;
  "visibility"?: string;
  "pushed_at"?: string;
  "created_at"?: string;
  "updated_at"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
};

export type GetV1GithubTrendingRepositoriesParams = {
  "language"?: string;
  "since"?: "daily" | "weekly" | "monthly";
  "spoken_language_code"?: string;
};

export type GetV1GithubTrendingRepositoriesResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "since"?: string;
  "language"?: unknown;
  "spoken_language_code"?: unknown;
  "repositories"?: Array<{
  "rank"?: number;
  "owner"?: string;
  "repo"?: string;
  "full_name"?: string;
  "url"?: string;
  "description"?: string;
  "language"?: string;
  "language_color"?: string;
  "stars_count"?: number;
  "forks_count"?: number;
  "stars_today"?: number;
  "stars_today_text"?: string;
  "built_by"?: Array<{
  "username"?: string;
  "avatar_url"?: string;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};

export type GetV1GithubTrendingDevelopersParams = {
  "language"?: string;
  "since"?: "daily" | "weekly" | "monthly";
};

export type GetV1GithubTrendingDevelopersResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "since"?: string;
  "language"?: unknown;
  "developers"?: Array<{
  "rank"?: number;
  "username"?: string;
  "name"?: string;
  "url"?: string;
  "avatar_url"?: string;
  "popular_repository"?: {
  "owner"?: string;
  "repo"?: string;
  "full_name"?: string;
  "url"?: string;
  "name"?: string;
  "description"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};

export type GetV1FacebookMarketplaceLocationSearchParams = {
  "query": string;
};

export type GetV1FacebookMarketplaceLocationSearchResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "locations"?: Array<{
  "name"?: string;
  "subtitle"?: string;
  "multi_line_address"?: Array<unknown>;
  "page_id"?: string;
  "latitude"?: number;
  "longitude"?: number;
  "city"?: string;
  "postal_code"?: string;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};

export type GetV1FacebookMarketplaceSearchParams = {
  "query": string;
  "category_id"?: string;
  "lat": number;
  "lng": number;
  "radius_km"?: number;
  "min_price"?: number;
  "max_price"?: number;
  "count"?: number;
  "sort_by"?: "suggested" | "distance_ascend" | "creation_time_descend" | "price_ascend" | "price_descend";
  "delivery_method"?: "all" | "local_pickup" | "shipping";
  "condition"?: "new" | "used_like_new" | "used_good" | "used_fair";
  "date_listed"?: "all" | "1" | "7" | "30" | "last_24_hours" | "last_7_days" | "last_30_days";
  "availability"?: "available" | "sold" | "all";
  "cursor"?: string;
};

export type GetV1FacebookMarketplaceSearchResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "listings"?: Array<{
  "id"?: string;
  "url"?: string;
  "title"?: string;
  "creation_time"?: unknown;
  "listing_date_text"?: unknown;
  "price"?: {
  "formatted_amount"?: string;
  "amount_with_offset_in_currency"?: number;
  "amount"?: number;
  [key: string]: unknown;
};
  "strikethrough_price"?: unknown;
  "location"?: {
  "city"?: string;
  "state"?: string;
  "display_name"?: string;
  "city_page_id"?: string;
  [key: string]: unknown;
};
  "primary_photo"?: {
  "id"?: string;
  "url"?: string;
  [key: string]: unknown;
};
  "category_id"?: string;
  "is_hidden"?: boolean;
  "is_live"?: boolean;
  "is_pending"?: boolean;
  "is_sold"?: boolean;
  "is_viewer_seller"?: boolean;
  "delivery_types"?: Array<string>;
  "story_type"?: string;
  "story_key"?: string;
  [key: string]: unknown;
}>;
  "cursor"?: string;
  "has_next_page"?: boolean;
  [key: string]: unknown;
};

export type GetV1FacebookMarketplaceItemParams = {
  "id"?: string;
  "url"?: string;
};

export type GetV1FacebookMarketplaceItemResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "id"?: string;
  "url"?: string;
  "title"?: string;
  "description"?: string;
  "creation_time"?: string;
  "listing_date_text"?: unknown;
  "availability_text"?: unknown;
  "location_text"?: string;
  "location"?: {
  "latitude"?: number;
  "longitude"?: number;
  [key: string]: unknown;
};
  "price"?: {
  "formatted_amount_zeros_stripped"?: string;
  "amount_with_offset_in_currency"?: number;
  "amount"?: number;
  "currency"?: string;
  [key: string]: unknown;
};
  "strikethrough_price"?: unknown;
  "category_id"?: string;
  "attributes"?: Array<{
  "attribute_name"?: string;
  "value"?: string;
  "label"?: string;
  [key: string]: unknown;
}>;
  "photos"?: Array<{
  "id"?: string;
  "url"?: string;
  "width"?: number;
  "height"?: number;
  "accessibility_caption"?: string;
  [key: string]: unknown;
}>;
  "is_hidden"?: boolean;
  "is_live"?: boolean;
  "is_pending"?: boolean;
  "is_sold"?: boolean;
  "is_viewer_seller"?: boolean;
  "is_shipping_offered"?: boolean;
  "is_buy_now_enabled"?: boolean;
  "messaging_enabled"?: boolean;
  "delivery_types"?: Array<string>;
  "share_uri"?: string;
  "seller"?: unknown;
  [key: string]: unknown;
};

export type GetV1FacebookEventsSearchParams = {
  "query": string;
  "cursor"?: string;
};

export type GetV1FacebookEventsSearchResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "events"?: Array<{
  "id"?: string;
  "name"?: string;
  "type"?: string;
  "url"?: string;
  "day_time_sentence"?: string;
  "event_place"?: {
  "__typename"?: string;
  "contextual_name"?: string;
  "__isNode"?: string;
  "id"?: string;
  [key: string]: unknown;
};
  "ticketing_context_row"?: {
  "price_range_text"?: unknown;
  [key: string]: unknown;
};
  "is_online"?: boolean;
  "is_past"?: boolean;
  "event_url"?: string;
  "event_kind"?: string;
  "start_timestamp"?: number;
  "cover_photo"?: {
  "accessibility_caption"?: string;
  "eventImage"?: {
  "uri"?: string;
  [key: string]: unknown;
};
  "id"?: string;
  [key: string]: unknown;
};
  "social_context"?: {
  "text"?: string;
  "interested_count"?: number;
  "going_count"?: number;
  "went_count"?: unknown;
  [key: string]: unknown;
};
  [key: string]: unknown;
}>;
  "cursor"?: string;
  [key: string]: unknown;
};

export type GetV1FacebookEventsParams = {
  "url": string;
  "time"?: "today" | "this_week" | "next_week";
  "cursor"?: string;
};

export type GetV1FacebookEventsResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "events"?: Array<{
  "id"?: string;
  "schema_context"?: unknown;
  "cover_photo"?: {
  "photo"?: {
  "accessibility_caption"?: string;
  "image"?: {
  "uri"?: string;
  [key: string]: unknown;
};
  "id"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "cover_video"?: unknown;
  "gif_cover_photo"?: unknown;
  "online_event_setup"?: unknown;
  "is_happening_now"?: boolean;
  "day_time_sentence"?: string;
  "name"?: string;
  "is_online"?: boolean;
  "ticketing_context_row"?: {
  "price_range_text"?: unknown;
  [key: string]: unknown;
};
  "event_place"?: {
  "__typename"?: string;
  "contextual_name"?: string;
  "__isNode"?: string;
  "id"?: string;
  [key: string]: unknown;
};
  "eventUrl"?: string;
  "can_page_viewer_invite_as_user"?: boolean;
  "can_viewer_invite"?: boolean;
  "can_viewer_rsvp"?: boolean;
  "can_viewer_share"?: boolean;
  "event_kind"?: string;
  "if_viewer_can_duplicate_event"?: unknown;
  "is_online_or_detected_online"?: boolean;
  "is_past"?: boolean;
  "is_viewer_host"?: boolean;
  "start_timestamp"?: number;
  "rsvp_button_renderer"?: {
  "__typename"?: string;
  "event"?: {
  "id"?: string;
  "connection_style"?: string;
  "can_viewer_join"?: boolean;
  "can_viewer_watch"?: boolean;
  "can_viewer_unwatch"?: boolean;
  "viewer_watch_status"?: string;
  "if_viewer_can_see_going_button"?: unknown;
  "event_connection_data_privacy_scope"?: unknown;
  "privacy_scope_for_toast"?: unknown;
  "can_join_group_chat"?: boolean;
  "created_for_group"?: unknown;
  "chat"?: unknown;
  [key: string]: unknown;
};
  "__module_operation_EventCometUniversalRSVPButton_event"?: {
  "__dr"?: string;
  [key: string]: unknown;
};
  "__module_component_EventCometUniversalRSVPButton_event"?: {
  "__dr"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "parent_if_exists_or_self"?: {
  "online_event_setup"?: unknown;
  "id"?: string;
  [key: string]: unknown;
};
  "live_virtual_event_info"?: unknown;
  "__typename"?: string;
  "social_context"?: {
  "text"?: string;
  "ranges"?: Array<unknown>;
  "interested_count"?: number;
  "going_count"?: number;
  "went_count"?: unknown;
  [key: string]: unknown;
};
  [key: string]: unknown;
}>;
  "cursor"?: string;
  [key: string]: unknown;
};

export type GetV1FacebookEventDetailsParams = {
  "id"?: string;
  "url"?: string;
};

export type GetV1FacebookEventDetailsResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "id"?: string;
  "url"?: string;
  "name"?: string;
  "description"?: string;
  "category"?: unknown;
  "categories"?: Array<unknown>;
  "is_online"?: boolean;
  "is_past"?: boolean;
  "event_kind"?: string;
  "privacy"?: string;
  "start_time"?: unknown;
  "end_time"?: unknown;
  "time_text"?: unknown;
  "duration"?: string;
  "price"?: unknown;
  "ticket_url"?: unknown;
  "ticket_source"?: unknown;
  "ticket_provider"?: unknown;
  "location_name"?: string;
  "address"?: string;
  "city"?: string;
  "city_id"?: string;
  "latitude"?: number;
  "longitude"?: number;
  "attendance_count"?: number;
  "attendance_facepile_count"?: number;
  "can_view_members"?: boolean;
  "host_context_text"?: string;
  "hosts"?: Array<{
  "id"?: string;
  "name"?: string;
  "type"?: string;
  "url"?: string;
  "is_verified"?: boolean;
  "profile_picture_url"?: string;
  [key: string]: unknown;
}>;
  "host_names"?: Array<string>;
  "creator"?: {
  "id"?: string;
  "name"?: string;
  "type"?: string;
  "url"?: unknown;
  "is_verified"?: unknown;
  "profile_picture_url"?: unknown;
  [key: string]: unknown;
};
  "description_links"?: Array<unknown>;
  "can_viewer_message"?: boolean;
  "is_viewer_host"?: boolean;
  "is_canceled"?: boolean;
  "cover_photo_url"?: string;
  "day_time_sentence"?: string;
  "rsvp_style"?: string;
  "event_place"?: {
  "__typename"?: string;
  "name"?: string;
  "contextual_name"?: string;
  "__isNode"?: string;
  "id"?: string;
  [key: string]: unknown;
};
  "price_info"?: unknown;
  "current_start_timestamp"?: number;
  "start_timestamp"?: number;
  "start_time_formatted"?: string;
  "interested_count"?: number;
  "going_count"?: number;
  [key: string]: unknown;
};

export type GetV1FacebookAdLibraryAdParams = {
  "id"?: string;
  "url"?: string;
  "trim"?: boolean;
  "cache_max_age"?: "1d" | "3d" | "7d" | "14d" | "30d";
};

export type GetV1FacebookAdLibraryAdResponse = ({
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "adid"?: number;
  "adArchiveID"?: number;
  "archiveTypes"?: Array<unknown>;
  "categories"?: Array<number>;
  "containsDigitallyCreatedMedia"?: boolean;
  "containsSensitiveContent"?: boolean;
  "collationCount"?: unknown;
  "collationID"?: unknown;
  "currency"?: string;
  "endDate"?: number;
  "entityType"?: string;
  "fevInfo"?: unknown;
  "finServAdData"?: {
  "is_deemed_finserv"?: boolean;
  "is_limited_delivery"?: boolean;
  [key: string]: unknown;
};
  "gatedType"?: string;
  "hasUserReported"?: boolean;
  "hiddenSafetyData"?: boolean;
  "hideDataStatus"?: string;
  "impressionsWithIndex"?: {
  "impressionsText"?: unknown;
  "impressionsIndex"?: number;
  [key: string]: unknown;
};
  "isAAAEligible"?: boolean;
  "isAdAccountActioned"?: boolean;
  "isActive"?: boolean;
  "isProfilePage"?: boolean;
  "pageID"?: number;
  "pageInfo"?: unknown;
  "pageIsDeleted"?: boolean;
  "pageName"?: string;
  "politicalCountries"?: Array<unknown>;
  "reachEstimate"?: unknown;
  "regionalRegulationData"?: {
  "finserv"?: {
  "is_deemed_finserv"?: boolean;
  "is_limited_delivery"?: boolean;
  [key: string]: unknown;
};
  "tw_anti_scam"?: {
  "is_limited_delivery"?: boolean;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "reportCount"?: unknown;
  "snapshot"?: {
  "ad_creative_id"?: number;
  "cards"?: Array<unknown>;
  "body_translations"?: {
  [key: string]: unknown;
};
  "byline"?: unknown;
  "caption"?: string;
  "cta_text"?: string;
  "dynamic_item_flags"?: {
  [key: string]: unknown;
};
  "dynamic_versions"?: unknown;
  "edited_snapshots"?: Array<unknown>;
  "effective_authorization_category"?: string;
  "event"?: Array<unknown>;
  "extra_images"?: Array<unknown>;
  "extra_links"?: Array<unknown>;
  "extra_texts"?: Array<unknown>;
  "extra_videos"?: Array<unknown>;
  "instagram_shopping_products"?: Array<unknown>;
  "display_format"?: string;
  "title"?: unknown;
  "link_description"?: unknown;
  "link_url"?: string;
  "page_welcome_message"?: unknown;
  "images"?: Array<unknown>;
  "videos"?: Array<{
  "video_hd_url"?: string;
  "video_sd_url"?: string;
  "watermarked_video_sd_url"?: string;
  "watermarked_video_hd_url"?: string;
  "video_preview_image_url"?: string;
  [key: string]: unknown;
}>;
  "creation_time"?: number;
  "page_id"?: number;
  "page_name"?: string;
  "page_profile_picture_url"?: string;
  "page_categories"?: {
  "197251360301109"?: string;
  [key: string]: unknown;
};
  "page_entity_type"?: string;
  "page_is_profile_page"?: boolean;
  "instagram_actor_name"?: string;
  "instagram_profile_pic_url"?: string;
  "instagram_url"?: string;
  "instagram_handle"?: string;
  "is_reshared"?: boolean;
  "version"?: number;
  "body"?: string;
  "brazil_tax_id"?: unknown;
  "branded_content"?: {
  "page_id"?: number;
  "page_name"?: string;
  "page_profile_picture_url"?: string;
  "page_categories"?: {
  "197251360301109"?: string;
  [key: string]: unknown;
};
  "current_page_name"?: string;
  "page_profile_uri"?: string;
  "page_is_deleted"?: boolean;
  [key: string]: unknown;
};
  "current_page_name"?: string;
  "disclaimer_label"?: unknown;
  "page_like_count"?: number;
  "page_profile_uri"?: string;
  "page_is_deleted"?: boolean;
  "root_reshared_post"?: unknown;
  "cta_type"?: string;
  "additional_info"?: unknown;
  "ec_certificates"?: unknown;
  "country_iso_code"?: unknown;
  "instagram_branded_content"?: {
  "instagram_bc_sponsor_id"?: string;
  "instagram_bc_sponsor_name"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "spend"?: unknown;
  "startDate"?: number;
  "stateMediaRunLabel"?: unknown;
  "publisherPlatform"?: Array<string>;
  "menuItems"?: Array<unknown>;
  "targetedOrReachedCountries"?: Array<unknown>;
  "totalActiveTime"?: number;
  "url"?: string;
  "startDateString"?: string;
  "endDateString"?: string;
  "aaa_info"?: {
  "targets_eu"?: boolean;
  "location_audience"?: Array<{
  "name"?: string;
  "num_obfuscated"?: number;
  "type"?: string;
  "excluded"?: boolean;
  [key: string]: unknown;
}>;
  "gender_audience"?: string;
  "age_audience"?: {
  "min"?: number;
  "max"?: number;
  [key: string]: unknown;
};
  "eu_total_reach"?: number;
  "age_country_gender_reach_breakdown"?: Array<{
  "country"?: string;
  "age_gender_breakdowns"?: Array<({
  "age_range"?: string;
  "male"?: number;
  "female"?: number;
  "unknown"?: number;
  [key: string]: unknown;
}) | ({
  "age_range"?: string;
  "male"?: number;
  "female"?: number;
  "unknown"?: unknown;
  [key: string]: unknown;
})>;
  [key: string]: unknown;
}>;
  "payer_beneficiary_data"?: Array<{
  "payer"?: string;
  "beneficiary"?: string;
  [key: string]: unknown;
}>;
  "has_violating_payer_beneficiary"?: boolean;
  "is_ad_taken_down"?: boolean;
  [key: string]: unknown;
};
  [key: string]: unknown;
}) | ({
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "adArchiveID"?: number;
  "endDate"?: number;
  "isAAAEligible"?: boolean;
  "isActive"?: boolean;
  "pageID"?: number;
  "pageName"?: string;
  "politicalCountries"?: Array<unknown>;
  "reachEstimate"?: unknown;
  "snapshot"?: {
  "ad_creative_id"?: number;
  "cards"?: Array<unknown>;
  "body_translations"?: {
  [key: string]: unknown;
};
  "byline"?: unknown;
  "caption"?: string;
  "cta_text"?: string;
  "dynamic_item_flags"?: {
  [key: string]: unknown;
};
  "dynamic_versions"?: unknown;
  "edited_snapshots"?: Array<unknown>;
  "effective_authorization_category"?: string;
  "event"?: Array<unknown>;
  "extra_images"?: Array<{
  "original_image_handle"?: string;
  "resized_image_handle"?: string;
  [key: string]: unknown;
}>;
  "extra_links"?: Array<string>;
  "extra_texts"?: Array<unknown>;
  "extra_videos"?: Array<unknown>;
  "instagram_shopping_products"?: Array<unknown>;
  "display_format"?: string;
  "title"?: string;
  "link_description"?: unknown;
  "link_url"?: string;
  "page_welcome_message"?: unknown;
  "images"?: Array<{
  "original_image_url"?: string;
  "resized_image_url"?: string;
  "watermarked_resized_image_url"?: string;
  "image_crops"?: {
  [key: string]: unknown;
};
  [key: string]: unknown;
}>;
  "videos"?: Array<unknown>;
  "creation_time"?: number;
  "page_id"?: number;
  "page_name"?: string;
  "page_profile_picture_url"?: string;
  "page_categories"?: {
  "1713352298924731"?: string;
  [key: string]: unknown;
};
  "page_entity_type"?: string;
  "page_is_profile_page"?: boolean;
  "instagram_actor_name"?: string;
  "instagram_profile_pic_url"?: string;
  "instagram_url"?: string;
  "instagram_handle"?: string;
  "is_reshared"?: boolean;
  "version"?: number;
  "body"?: string;
  "brazil_tax_id"?: unknown;
  "branded_content"?: unknown;
  "current_page_name"?: string;
  "disclaimer_label"?: unknown;
  "page_like_count"?: number;
  "page_profile_uri"?: string;
  "page_is_deleted"?: boolean;
  "root_reshared_post"?: unknown;
  "cta_type"?: string;
  "additional_info"?: unknown;
  "ec_certificates"?: unknown;
  "country_iso_code"?: unknown;
  "instagram_branded_content"?: unknown;
  [key: string]: unknown;
};
  "totalActiveTime"?: number;
  "spend"?: unknown;
  "startDate"?: number;
  "publisherPlatform"?: Array<string>;
  "url"?: string;
  "startDateString"?: string;
  "endDateString"?: string;
  "aaa_info"?: unknown;
  [key: string]: unknown;
});

export type GetV1FacebookAdLibraryAdTranscriptParams = {
  "id"?: string;
  "url"?: string;
  "cache_max_age"?: "1d" | "3d" | "7d" | "14d" | "30d";
};

export type GetV1FacebookAdLibraryAdTranscriptResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "data"?: {
  "ad_id"?: string;
  "url"?: string;
  "transcript"?: string;
  "transcript_available"?: boolean;
  [key: string]: unknown;
};
  [key: string]: unknown;
};

export type GetV1FacebookAdLibrarySearchAdsParams = {
  "query": string;
  "sort_by"?: "total_impressions" | "relevancy_monthly_grouped";
  "search_type"?: "keyword_unordered" | "keyword_exact_phrase";
  "ad_type"?: "all" | "political_and_issue_ads";
  "country"?: string;
  "language"?: string;
  "status"?: "ALL" | "ACTIVE" | "INACTIVE";
  "media_type"?: "ALL" | "IMAGE" | "VIDEO" | "MEME" | "IMAGE_AND_MEME" | "NONE";
  "start_date"?: string;
  "end_date"?: string;
  "cursor"?: string;
  "trim"?: boolean;
};

export type GetV1FacebookAdLibrarySearchAdsResponse = ({
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "searchResults"?: Array<{
  "ad_archive_id"?: string;
  "ad_id"?: unknown;
  "archive_types"?: Array<unknown>;
  "categories"?: Array<string>;
  "collation_count"?: number;
  "collation_id"?: string;
  "contains_digital_created_media"?: boolean;
  "contains_sensitive_content"?: boolean;
  "currency"?: string;
  "end_date"?: number;
  "entity_type"?: string;
  "fev_info"?: unknown;
  "finserv_ad_data"?: {
  "is_deemed_finserv"?: boolean;
  "is_limited_delivery"?: boolean;
  [key: string]: unknown;
};
  "gated_type"?: string;
  "has_user_reported"?: boolean;
  "hidden_safety_data"?: boolean;
  "hide_data_status"?: string;
  "impressions_with_index"?: {
  "impressions_text"?: unknown;
  "impressions_index"?: number;
  [key: string]: unknown;
};
  "is_aaa_eligible"?: boolean;
  "is_active"?: boolean;
  "is_profile_page"?: boolean;
  "menu_items"?: Array<unknown>;
  "page_id"?: string;
  "page_is_deleted"?: boolean;
  "page_name"?: string;
  "political_countries"?: Array<unknown>;
  "publisher_platform"?: Array<string>;
  "reach_estimate"?: unknown;
  "regional_regulation_data"?: {
  "finserv"?: {
  "is_deemed_finserv"?: boolean;
  "is_limited_delivery"?: boolean;
  [key: string]: unknown;
};
  "tw_anti_scam"?: {
  "is_limited_delivery"?: boolean;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "report_count"?: unknown;
  "snapshot"?: {
  "body"?: {
  "text"?: string;
  [key: string]: unknown;
};
  "branded_content"?: unknown;
  "brazil_tax_id"?: unknown;
  "byline"?: unknown;
  "caption"?: unknown;
  "cards"?: Array<unknown>;
  "cta_text"?: string;
  "cta_type"?: string;
  "country_iso_code"?: unknown;
  "current_page_name"?: string;
  "disclaimer_label"?: unknown;
  "display_format"?: string;
  "event"?: unknown;
  "images"?: Array<{
  "original_image_url"?: string;
  "resized_image_url"?: string;
  "watermarked_resized_image_url"?: string;
  "image_crops"?: Array<unknown>;
  [key: string]: unknown;
}>;
  "is_reshared"?: boolean;
  "link_description"?: unknown;
  "link_url"?: unknown;
  "page_categories"?: Array<string>;
  "page_entity_type"?: string;
  "page_id"?: string;
  "page_is_deleted"?: boolean;
  "page_is_profile_page"?: boolean;
  "page_like_count"?: number;
  "page_name"?: string;
  "page_profile_picture_url"?: string;
  "page_profile_uri"?: string;
  "root_reshared_post"?: unknown;
  "title"?: unknown;
  "videos"?: Array<unknown>;
  "additional_info"?: unknown;
  "ec_certificates"?: Array<unknown>;
  "extra_images"?: Array<unknown>;
  "extra_links"?: Array<unknown>;
  "extra_texts"?: Array<unknown>;
  "extra_videos"?: Array<unknown>;
  [key: string]: unknown;
};
  "spend"?: unknown;
  "start_date"?: number;
  "state_media_run_label"?: unknown;
  "targeted_or_reached_countries"?: Array<unknown>;
  "total_active_time"?: number;
  [key: string]: unknown;
}>;
  "searchResultsCount"?: number;
  "cursor"?: string;
  [key: string]: unknown;
}) | ({
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "searchResults"?: Array<{
  "ad_archive_id"?: string;
  "end_date"?: number;
  "is_aaa_eligible"?: boolean;
  "is_active"?: boolean;
  "page_id"?: string;
  "page_name"?: string;
  "political_countries"?: Array<unknown>;
  "reach_estimate"?: unknown;
  "snapshot"?: {
  "branded_content"?: unknown;
  "page_id"?: string;
  "page_is_deleted"?: boolean;
  "page_profile_uri"?: string;
  "root_reshared_post"?: unknown;
  "byline"?: unknown;
  "disclaimer_label"?: unknown;
  "page_name"?: string;
  "page_profile_picture_url"?: string;
  "body"?: {
  "text"?: string;
  [key: string]: unknown;
};
  "is_reshared"?: boolean;
  "brazil_tax_id"?: unknown;
  "caption"?: string;
  "cards"?: Array<unknown>;
  "cta_text"?: string;
  "cta_type"?: string;
  "country_iso_code"?: unknown;
  "current_page_name"?: string;
  "display_format"?: string;
  "event"?: unknown;
  "images"?: Array<{
  "original_image_url"?: string;
  "resized_image_url"?: string;
  "watermarked_resized_image_url"?: string;
  "image_crops"?: Array<unknown>;
  [key: string]: unknown;
}>;
  "link_description"?: string;
  "link_url"?: string;
  "page_categories"?: Array<string>;
  "page_entity_type"?: string;
  "page_is_profile_page"?: boolean;
  "page_like_count"?: number;
  "title"?: string;
  "videos"?: Array<unknown>;
  "additional_info"?: unknown;
  "ec_certificates"?: Array<unknown>;
  "extra_images"?: Array<unknown>;
  "extra_links"?: Array<unknown>;
  "extra_texts"?: Array<unknown>;
  "extra_videos"?: Array<unknown>;
  [key: string]: unknown;
};
  "total_active_time"?: unknown;
  "spend"?: unknown;
  "start_date"?: number;
  "publisher_platform"?: Array<string>;
  "url"?: string;
  "start_date_string"?: string;
  "end_date_string"?: string;
  [key: string]: unknown;
}>;
  "searchResultsCount"?: number;
  "cursor"?: string;
  [key: string]: unknown;
});

export type PostV1FacebookAdLibrarySearchAdsParams = {
  "query": string;
  "sort_by"?: "total_impressions" | "relevancy_monthly_grouped";
  "search_type"?: "keyword_unordered" | "keyword_exact_phrase";
  "ad_type"?: "all" | "political_and_issue_ads";
  "country"?: string;
  "language"?: string;
  "status"?: "ALL" | "ACTIVE" | "INACTIVE";
  "media_type"?: "ALL" | "IMAGE" | "VIDEO" | "MEME" | "IMAGE_AND_MEME" | "NONE";
  "start_date"?: string;
  "end_date"?: string;
  "cursor"?: string;
  "trim"?: boolean;
};

export type PostV1FacebookAdLibrarySearchAdsResponse = ({
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "searchResults"?: Array<{
  "ad_archive_id"?: string;
  "ad_id"?: unknown;
  "archive_types"?: Array<unknown>;
  "categories"?: Array<string>;
  "collation_count"?: number;
  "collation_id"?: string;
  "contains_digital_created_media"?: boolean;
  "contains_sensitive_content"?: boolean;
  "currency"?: string;
  "end_date"?: number;
  "entity_type"?: string;
  "fev_info"?: unknown;
  "finserv_ad_data"?: {
  "is_deemed_finserv"?: boolean;
  "is_limited_delivery"?: boolean;
  [key: string]: unknown;
};
  "gated_type"?: string;
  "has_user_reported"?: boolean;
  "hidden_safety_data"?: boolean;
  "hide_data_status"?: string;
  "impressions_with_index"?: {
  "impressions_text"?: unknown;
  "impressions_index"?: number;
  [key: string]: unknown;
};
  "is_aaa_eligible"?: boolean;
  "is_active"?: boolean;
  "is_profile_page"?: boolean;
  "menu_items"?: Array<unknown>;
  "page_id"?: string;
  "page_is_deleted"?: boolean;
  "page_name"?: string;
  "political_countries"?: Array<unknown>;
  "publisher_platform"?: Array<string>;
  "reach_estimate"?: unknown;
  "regional_regulation_data"?: {
  "finserv"?: {
  "is_deemed_finserv"?: boolean;
  "is_limited_delivery"?: boolean;
  [key: string]: unknown;
};
  "tw_anti_scam"?: {
  "is_limited_delivery"?: boolean;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "report_count"?: unknown;
  "snapshot"?: {
  "body"?: {
  "text"?: string;
  [key: string]: unknown;
};
  "branded_content"?: unknown;
  "brazil_tax_id"?: unknown;
  "byline"?: unknown;
  "caption"?: unknown;
  "cards"?: Array<unknown>;
  "cta_text"?: string;
  "cta_type"?: string;
  "country_iso_code"?: unknown;
  "current_page_name"?: string;
  "disclaimer_label"?: unknown;
  "display_format"?: string;
  "event"?: unknown;
  "images"?: Array<{
  "original_image_url"?: string;
  "resized_image_url"?: string;
  "watermarked_resized_image_url"?: string;
  "image_crops"?: Array<unknown>;
  [key: string]: unknown;
}>;
  "is_reshared"?: boolean;
  "link_description"?: unknown;
  "link_url"?: unknown;
  "page_categories"?: Array<string>;
  "page_entity_type"?: string;
  "page_id"?: string;
  "page_is_deleted"?: boolean;
  "page_is_profile_page"?: boolean;
  "page_like_count"?: number;
  "page_name"?: string;
  "page_profile_picture_url"?: string;
  "page_profile_uri"?: string;
  "root_reshared_post"?: unknown;
  "title"?: unknown;
  "videos"?: Array<unknown>;
  "additional_info"?: unknown;
  "ec_certificates"?: Array<unknown>;
  "extra_images"?: Array<unknown>;
  "extra_links"?: Array<unknown>;
  "extra_texts"?: Array<unknown>;
  "extra_videos"?: Array<unknown>;
  [key: string]: unknown;
};
  "spend"?: unknown;
  "start_date"?: number;
  "state_media_run_label"?: unknown;
  "targeted_or_reached_countries"?: Array<unknown>;
  "total_active_time"?: number;
  [key: string]: unknown;
}>;
  "searchResultsCount"?: number;
  "cursor"?: string;
  [key: string]: unknown;
}) | ({
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "searchResults"?: Array<{
  "ad_archive_id"?: string;
  "end_date"?: number;
  "is_aaa_eligible"?: boolean;
  "is_active"?: boolean;
  "page_id"?: string;
  "page_name"?: string;
  "political_countries"?: Array<unknown>;
  "reach_estimate"?: unknown;
  "snapshot"?: {
  "branded_content"?: unknown;
  "page_id"?: string;
  "page_is_deleted"?: boolean;
  "page_profile_uri"?: string;
  "root_reshared_post"?: unknown;
  "byline"?: unknown;
  "disclaimer_label"?: unknown;
  "page_name"?: string;
  "page_profile_picture_url"?: string;
  "body"?: {
  "text"?: string;
  [key: string]: unknown;
};
  "is_reshared"?: boolean;
  "brazil_tax_id"?: unknown;
  "caption"?: string;
  "cards"?: Array<unknown>;
  "cta_text"?: string;
  "cta_type"?: string;
  "country_iso_code"?: unknown;
  "current_page_name"?: string;
  "display_format"?: string;
  "event"?: unknown;
  "images"?: Array<{
  "original_image_url"?: string;
  "resized_image_url"?: string;
  "watermarked_resized_image_url"?: string;
  "image_crops"?: Array<unknown>;
  [key: string]: unknown;
}>;
  "link_description"?: string;
  "link_url"?: string;
  "page_categories"?: Array<string>;
  "page_entity_type"?: string;
  "page_is_profile_page"?: boolean;
  "page_like_count"?: number;
  "title"?: string;
  "videos"?: Array<unknown>;
  "additional_info"?: unknown;
  "ec_certificates"?: Array<unknown>;
  "extra_images"?: Array<unknown>;
  "extra_links"?: Array<unknown>;
  "extra_texts"?: Array<unknown>;
  "extra_videos"?: Array<unknown>;
  [key: string]: unknown;
};
  "total_active_time"?: unknown;
  "spend"?: unknown;
  "start_date"?: number;
  "publisher_platform"?: Array<string>;
  "url"?: string;
  "start_date_string"?: string;
  "end_date_string"?: string;
  [key: string]: unknown;
}>;
  "searchResultsCount"?: number;
  "cursor"?: string;
  [key: string]: unknown;
});

export type GetV1FacebookAdLibraryCompanyAdsParams = {
  "pageId"?: string;
  "companyName"?: string;
  "country"?: string;
  "status"?: "ALL" | "ACTIVE" | "INACTIVE";
  "media_type"?: "ALL" | "IMAGE" | "VIDEO" | "MEME" | "IMAGE_AND_MEME" | "NONE";
  "language"?: string;
  "sort_by"?: "total_impressions" | "relevancy_monthly_grouped";
  "start_date"?: string;
  "end_date"?: string;
  "cursor"?: string;
  "trim"?: boolean;
};

export type GetV1FacebookAdLibraryCompanyAdsResponse = ({
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "results"?: Array<{
  "ad_archive_id"?: string;
  "ad_id"?: unknown;
  "archive_types"?: Array<unknown>;
  "categories"?: Array<string>;
  "collation_count"?: number;
  "collation_id"?: string;
  "contains_digital_created_media"?: boolean;
  "contains_sensitive_content"?: boolean;
  "currency"?: string;
  "end_date"?: number;
  "entity_type"?: string;
  "fev_info"?: unknown;
  "finserv_ad_data"?: {
  "is_deemed_finserv"?: boolean;
  "is_limited_delivery"?: boolean;
  [key: string]: unknown;
};
  "gated_type"?: string;
  "has_user_reported"?: boolean;
  "hidden_safety_data"?: boolean;
  "hide_data_status"?: string;
  "impressions_with_index"?: {
  "impressions_text"?: unknown;
  "impressions_index"?: number;
  [key: string]: unknown;
};
  "is_aaa_eligible"?: boolean;
  "is_active"?: boolean;
  "is_profile_page"?: boolean;
  "menu_items"?: Array<unknown>;
  "page_id"?: string;
  "page_is_deleted"?: boolean;
  "page_name"?: string;
  "political_countries"?: Array<unknown>;
  "publisher_platform"?: Array<string>;
  "reach_estimate"?: unknown;
  "regional_regulation_data"?: {
  "finserv"?: {
  "is_deemed_finserv"?: boolean;
  "is_limited_delivery"?: boolean;
  [key: string]: unknown;
};
  "tw_anti_scam"?: {
  "is_limited_delivery"?: boolean;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "report_count"?: unknown;
  "snapshot"?: {
  "body"?: {
  "text"?: string;
  [key: string]: unknown;
};
  "branded_content"?: {
  "current_page_name"?: string;
  "page_categories"?: Array<string>;
  "page_id"?: string;
  "page_is_deleted"?: boolean;
  "page_name"?: string;
  "page_profile_pic_url"?: string;
  "page_profile_uri"?: string;
  [key: string]: unknown;
};
  "brazil_tax_id"?: unknown;
  "byline"?: unknown;
  "caption"?: string;
  "cards"?: Array<unknown>;
  "cta_text"?: string;
  "cta_type"?: string;
  "country_iso_code"?: unknown;
  "current_page_name"?: string;
  "disclaimer_label"?: unknown;
  "display_format"?: string;
  "event"?: unknown;
  "images"?: Array<unknown>;
  "is_reshared"?: boolean;
  "link_description"?: unknown;
  "link_url"?: string;
  "page_categories"?: Array<string>;
  "page_entity_type"?: string;
  "page_id"?: string;
  "page_is_deleted"?: boolean;
  "page_is_profile_page"?: boolean;
  "page_like_count"?: number;
  "page_name"?: string;
  "page_profile_picture_url"?: string;
  "page_profile_uri"?: string;
  "root_reshared_post"?: unknown;
  "title"?: unknown;
  "videos"?: Array<{
  "video_hd_url"?: string;
  "video_preview_image_url"?: string;
  "video_sd_url"?: string;
  "watermarked_video_hd_url"?: string;
  "watermarked_video_sd_url"?: string;
  [key: string]: unknown;
}>;
  "additional_info"?: unknown;
  "ec_certificates"?: Array<unknown>;
  "extra_images"?: Array<unknown>;
  "extra_links"?: Array<unknown>;
  "extra_texts"?: Array<unknown>;
  "extra_videos"?: Array<unknown>;
  [key: string]: unknown;
};
  "spend"?: unknown;
  "start_date"?: number;
  "state_media_run_label"?: unknown;
  "targeted_or_reached_countries"?: Array<unknown>;
  "total_active_time"?: unknown;
  [key: string]: unknown;
}>;
  "cursor"?: string;
  [key: string]: unknown;
}) | ({
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "results"?: Array<{
  "ad_archive_id"?: string;
  "end_date"?: number;
  "is_aaa_eligible"?: boolean;
  "is_active"?: boolean;
  "page_id"?: string;
  "page_name"?: string;
  "political_countries"?: Array<unknown>;
  "reach_estimate"?: unknown;
  "snapshot"?: {
  "body"?: {
  "text"?: string;
  [key: string]: unknown;
};
  "branded_content"?: unknown;
  "brazil_tax_id"?: unknown;
  "byline"?: unknown;
  "caption"?: string;
  "cards"?: Array<unknown>;
  "cta_text"?: string;
  "cta_type"?: string;
  "country_iso_code"?: unknown;
  "current_page_name"?: string;
  "disclaimer_label"?: unknown;
  "display_format"?: string;
  "event"?: unknown;
  "images"?: Array<unknown>;
  "is_reshared"?: boolean;
  "link_description"?: unknown;
  "link_url"?: string;
  "page_categories"?: Array<string>;
  "page_entity_type"?: string;
  "page_id"?: string;
  "page_is_deleted"?: boolean;
  "page_is_profile_page"?: boolean;
  "page_like_count"?: number;
  "page_name"?: string;
  "page_profile_picture_url"?: string;
  "page_profile_uri"?: string;
  "root_reshared_post"?: unknown;
  "title"?: string;
  "videos"?: Array<{
  "video_hd_url"?: string;
  "video_preview_image_url"?: string;
  "video_sd_url"?: string;
  "watermarked_video_hd_url"?: string;
  "watermarked_video_sd_url"?: string;
  [key: string]: unknown;
}>;
  "additional_info"?: unknown;
  "ec_certificates"?: Array<unknown>;
  "extra_images"?: Array<unknown>;
  "extra_links"?: Array<string>;
  "extra_texts"?: Array<unknown>;
  "extra_videos"?: Array<{
  "video_hd_handle"?: string;
  "video_sd_handle"?: string;
  "watermarked_video_hd_url"?: unknown;
  "watermarked_video_sd_url"?: unknown;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  "total_active_time"?: unknown;
  "spend"?: unknown;
  "start_date"?: number;
  "publisher_platform"?: Array<string>;
  "url"?: string;
  "start_date_string"?: string;
  "end_date_string"?: string;
  [key: string]: unknown;
}>;
  "cursor"?: string;
  [key: string]: unknown;
});

export type PostV1FacebookAdLibraryCompanyAdsParams = {
  "pageId"?: string;
  "companyName"?: string;
  "country"?: string;
  "status"?: "ALL" | "ACTIVE" | "INACTIVE";
  "media_type"?: "ALL" | "IMAGE" | "VIDEO" | "MEME" | "IMAGE_AND_MEME" | "NONE";
  "language"?: string;
  "sort_by"?: "total_impressions" | "relevancy_monthly_grouped";
  "start_date"?: string;
  "end_date"?: string;
  "cursor"?: string;
  "trim"?: boolean;
};

export type PostV1FacebookAdLibraryCompanyAdsResponse = ({
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "results"?: Array<{
  "ad_archive_id"?: string;
  "ad_id"?: unknown;
  "archive_types"?: Array<unknown>;
  "categories"?: Array<string>;
  "collation_count"?: number;
  "collation_id"?: string;
  "contains_digital_created_media"?: boolean;
  "contains_sensitive_content"?: boolean;
  "currency"?: string;
  "end_date"?: number;
  "entity_type"?: string;
  "fev_info"?: unknown;
  "finserv_ad_data"?: {
  "is_deemed_finserv"?: boolean;
  "is_limited_delivery"?: boolean;
  [key: string]: unknown;
};
  "gated_type"?: string;
  "has_user_reported"?: boolean;
  "hidden_safety_data"?: boolean;
  "hide_data_status"?: string;
  "impressions_with_index"?: {
  "impressions_text"?: unknown;
  "impressions_index"?: number;
  [key: string]: unknown;
};
  "is_aaa_eligible"?: boolean;
  "is_active"?: boolean;
  "is_profile_page"?: boolean;
  "menu_items"?: Array<unknown>;
  "page_id"?: string;
  "page_is_deleted"?: boolean;
  "page_name"?: string;
  "political_countries"?: Array<unknown>;
  "publisher_platform"?: Array<string>;
  "reach_estimate"?: unknown;
  "regional_regulation_data"?: {
  "finserv"?: {
  "is_deemed_finserv"?: boolean;
  "is_limited_delivery"?: boolean;
  [key: string]: unknown;
};
  "tw_anti_scam"?: {
  "is_limited_delivery"?: boolean;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "report_count"?: unknown;
  "snapshot"?: {
  "body"?: {
  "text"?: string;
  [key: string]: unknown;
};
  "branded_content"?: {
  "current_page_name"?: string;
  "page_categories"?: Array<string>;
  "page_id"?: string;
  "page_is_deleted"?: boolean;
  "page_name"?: string;
  "page_profile_pic_url"?: string;
  "page_profile_uri"?: string;
  [key: string]: unknown;
};
  "brazil_tax_id"?: unknown;
  "byline"?: unknown;
  "caption"?: string;
  "cards"?: Array<unknown>;
  "cta_text"?: string;
  "cta_type"?: string;
  "country_iso_code"?: unknown;
  "current_page_name"?: string;
  "disclaimer_label"?: unknown;
  "display_format"?: string;
  "event"?: unknown;
  "images"?: Array<unknown>;
  "is_reshared"?: boolean;
  "link_description"?: unknown;
  "link_url"?: string;
  "page_categories"?: Array<string>;
  "page_entity_type"?: string;
  "page_id"?: string;
  "page_is_deleted"?: boolean;
  "page_is_profile_page"?: boolean;
  "page_like_count"?: number;
  "page_name"?: string;
  "page_profile_picture_url"?: string;
  "page_profile_uri"?: string;
  "root_reshared_post"?: unknown;
  "title"?: unknown;
  "videos"?: Array<{
  "video_hd_url"?: string;
  "video_preview_image_url"?: string;
  "video_sd_url"?: string;
  "watermarked_video_hd_url"?: string;
  "watermarked_video_sd_url"?: string;
  [key: string]: unknown;
}>;
  "additional_info"?: unknown;
  "ec_certificates"?: Array<unknown>;
  "extra_images"?: Array<unknown>;
  "extra_links"?: Array<unknown>;
  "extra_texts"?: Array<unknown>;
  "extra_videos"?: Array<unknown>;
  [key: string]: unknown;
};
  "spend"?: unknown;
  "start_date"?: number;
  "state_media_run_label"?: unknown;
  "targeted_or_reached_countries"?: Array<unknown>;
  "total_active_time"?: unknown;
  [key: string]: unknown;
}>;
  "cursor"?: string;
  [key: string]: unknown;
}) | ({
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "results"?: Array<{
  "ad_archive_id"?: string;
  "end_date"?: number;
  "is_aaa_eligible"?: boolean;
  "is_active"?: boolean;
  "page_id"?: string;
  "page_name"?: string;
  "political_countries"?: Array<unknown>;
  "reach_estimate"?: unknown;
  "snapshot"?: {
  "body"?: {
  "text"?: string;
  [key: string]: unknown;
};
  "branded_content"?: unknown;
  "brazil_tax_id"?: unknown;
  "byline"?: unknown;
  "caption"?: string;
  "cards"?: Array<unknown>;
  "cta_text"?: string;
  "cta_type"?: string;
  "country_iso_code"?: unknown;
  "current_page_name"?: string;
  "disclaimer_label"?: unknown;
  "display_format"?: string;
  "event"?: unknown;
  "images"?: Array<unknown>;
  "is_reshared"?: boolean;
  "link_description"?: unknown;
  "link_url"?: string;
  "page_categories"?: Array<string>;
  "page_entity_type"?: string;
  "page_id"?: string;
  "page_is_deleted"?: boolean;
  "page_is_profile_page"?: boolean;
  "page_like_count"?: number;
  "page_name"?: string;
  "page_profile_picture_url"?: string;
  "page_profile_uri"?: string;
  "root_reshared_post"?: unknown;
  "title"?: string;
  "videos"?: Array<{
  "video_hd_url"?: string;
  "video_preview_image_url"?: string;
  "video_sd_url"?: string;
  "watermarked_video_hd_url"?: string;
  "watermarked_video_sd_url"?: string;
  [key: string]: unknown;
}>;
  "additional_info"?: unknown;
  "ec_certificates"?: Array<unknown>;
  "extra_images"?: Array<unknown>;
  "extra_links"?: Array<string>;
  "extra_texts"?: Array<unknown>;
  "extra_videos"?: Array<{
  "video_hd_handle"?: string;
  "video_sd_handle"?: string;
  "watermarked_video_hd_url"?: unknown;
  "watermarked_video_sd_url"?: unknown;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  "total_active_time"?: unknown;
  "spend"?: unknown;
  "start_date"?: number;
  "publisher_platform"?: Array<string>;
  "url"?: string;
  "start_date_string"?: string;
  "end_date_string"?: string;
  [key: string]: unknown;
}>;
  "cursor"?: string;
  [key: string]: unknown;
});

export type GetV1FacebookAdLibrarySearchCompaniesParams = {
  "query": string;
};

export type GetV1FacebookAdLibrarySearchCompaniesResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "searchResults"?: Array<{
  "page_id"?: string;
  "category"?: string;
  "image_uri"?: string;
  "likes"?: number;
  "verification"?: string;
  "name"?: string;
  "country"?: unknown;
  "entity_type"?: string;
  "ig_username"?: string;
  "ig_followers"?: number;
  "ig_verification"?: boolean;
  "page_alias"?: string;
  "page_is_deleted"?: boolean;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};

export type GetV1TiktokAdLibrarySearchParams = {
  "query"?: string;
  "advertiser_name"?: string;
  "cursor"?: string;
};

export type GetV1TiktokAdLibrarySearchResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "source"?: string;
  "advertiser_name"?: string;
  "resolved_advertiser_name"?: string;
  "advertiser_matches"?: Array<{
  "name"?: string;
  "ids"?: string;
  [key: string]: unknown;
}>;
  "ads"?: Array<{
  "id"?: string;
  "url"?: string;
  "name"?: string;
  "audit_status"?: string;
  "type"?: string;
  "first_shown_date"?: number;
  "last_shown_date"?: number;
  "videos"?: Array<{
  "video_url"?: string;
  "cover_img"?: string;
  [key: string]: unknown;
}>;
  "estimated_audience"?: string;
  "spent"?: string;
  "impression"?: number;
  "show_mode"?: number;
  "image_urls"?: Array<unknown>;
  "rejection_info"?: unknown;
  "sor_audit_status"?: string;
  [key: string]: unknown;
}>;
  "total"?: number;
  "has_more"?: boolean;
  "cursor"?: string;
  [key: string]: unknown;
};

export type GetV1TiktokAdLibraryAdParams = {
  "ad_id": string;
};

export type GetV1TiktokAdLibraryAdResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "ad_title"?: string;
  "brand_name"?: string;
  "comment"?: number;
  "cost"?: number;
  "country_code"?: Array<string>;
  "ctr"?: number;
  "favorite"?: boolean;
  "has_summary"?: boolean;
  "highlight_text"?: string;
  "id"?: string;
  "industry_key"?: string;
  "is_search"?: boolean;
  "keyword_list"?: unknown;
  "landing_page"?: string;
  "like"?: number;
  "objective_key"?: string;
  "objectives"?: Array<{
  "label"?: string;
  "value"?: number;
  [key: string]: unknown;
}>;
  "pattern_label"?: Array<unknown>;
  "share"?: number;
  "source"?: string;
  "source_key"?: number;
  "video_info"?: {
  "vid"?: string;
  "duration"?: number;
  "cover"?: string;
  "video_url"?: {
  "540p"?: string;
  "720p"?: string;
  [key: string]: unknown;
};
  "width"?: number;
  "height"?: number;
  [key: string]: unknown;
};
  "voice_over"?: boolean;
  "creative_center_url"?: string;
  "detail_analysis"?: unknown;
  "interactive_time_analysis"?: {
  "ctr"?: {
  "metric"?: string;
  "analysis"?: Array<({
  "second"?: number;
  "value"?: number;
  [key: string]: unknown;
}) | ({
  "second"?: number;
  "value"?: number;
  [key: string]: unknown;
})>;
  "duration"?: number;
  "highlight"?: Array<number>;
  "percentile"?: number;
  [key: string]: unknown;
};
  "cvr"?: {
  "metric"?: string;
  "analysis"?: Array<{
  "second"?: number;
  "value"?: number;
  [key: string]: unknown;
}>;
  "duration"?: number;
  "highlight"?: Array<unknown>;
  "percentile"?: number;
  [key: string]: unknown;
};
  "clicks"?: {
  "metric"?: string;
  "analysis"?: Array<({
  "second"?: number;
  "value"?: number;
  [key: string]: unknown;
}) | ({
  "second"?: number;
  "value"?: number;
  [key: string]: unknown;
})>;
  "duration"?: number;
  "highlight"?: Array<number>;
  "percentile"?: number;
  [key: string]: unknown;
};
  "conversion"?: {
  "metric"?: string;
  "analysis"?: Array<{
  "second"?: number;
  "value"?: number;
  [key: string]: unknown;
}>;
  "duration"?: number;
  "highlight"?: Array<unknown>;
  "percentile"?: number;
  [key: string]: unknown;
};
  "remain"?: {
  "metric"?: string;
  "analysis"?: Array<({
  "second"?: number;
  "value"?: number;
  [key: string]: unknown;
}) | ({
  "second"?: number;
  "value"?: number;
  [key: string]: unknown;
})>;
  "duration"?: number;
  "highlight"?: Array<unknown>;
  "percentile"?: number;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "recommended_for_you"?: Array<({
  "ad_title"?: string;
  "brand_name"?: string;
  "cost"?: number;
  "ctr"?: number;
  "favorite"?: boolean;
  "id"?: string;
  "industry_key"?: string;
  "is_search"?: boolean;
  "like"?: number;
  "objective_key"?: string;
  "video_info"?: {
  "vid"?: string;
  "duration"?: number;
  "cover"?: string;
  "video_url"?: {
  "720p"?: string;
  [key: string]: unknown;
};
  "width"?: number;
  "height"?: number;
  [key: string]: unknown;
};
  [key: string]: unknown;
}) | ({
  "ad_title"?: string;
  "brand_name"?: string;
  "cost"?: number;
  "ctr"?: number;
  "favorite"?: boolean;
  "id"?: string;
  "industry_key"?: string;
  "is_search"?: boolean;
  "like"?: number;
  "objective_key"?: string;
  "video_info"?: {
  "vid"?: string;
  "duration"?: number;
  "cover"?: string;
  "video_url"?: {
  "1080p"?: string;
  "360p"?: string;
  "480p"?: string;
  "540p"?: string;
  "720p"?: string;
  [key: string]: unknown;
};
  "width"?: number;
  "height"?: number;
  [key: string]: unknown;
};
  [key: string]: unknown;
})>;
  [key: string]: unknown;
};

export type GetV1GoogleCompanyAdsParams = {
  "domain"?: string;
  "advertiser_id"?: string;
  "topic"?: "all" | "political";
  "region"?: string;
  "start_date"?: string;
  "end_date"?: string;
  "platform"?: "google_maps" | "google_play" | "google_search" | "google_shopping" | "youtube";
  "format"?: "text" | "image" | "video";
  "get_ad_details"?: string;
  "cursor"?: string;
};

export type GetV1GoogleCompanyAdsResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "ads"?: Array<({
  "advertiserId"?: string;
  "creativeId"?: string;
  "format"?: string;
  "adUrl"?: string;
  "advertiserName"?: string;
  "imageUrl"?: unknown;
  "firstShown"?: string;
  "lastShown"?: string;
  [key: string]: unknown;
}) | ({
  "advertiserId"?: string;
  "creativeId"?: string;
  "format"?: string;
  "adUrl"?: string;
  "advertiserName"?: string;
  "imageUrl"?: string;
  "firstShown"?: string;
  "lastShown"?: string;
  [key: string]: unknown;
})>;
  "cursor"?: string;
  "number_of_ads_estimate"?: number;
  [key: string]: unknown;
};

export type GetV1GoogleAdParams = {
  "url": string;
  "cache_max_age"?: "1d" | "3d" | "7d" | "14d" | "30d";
};

export type GetV1GoogleAdResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "advertiserId"?: string;
  "creativeId"?: string;
  "firstShown"?: unknown;
  "lastShown"?: string;
  "format"?: string;
  "overallImpressions"?: {
  "min"?: unknown;
  "max"?: unknown;
  [key: string]: unknown;
};
  "creativeRegions"?: Array<{
  "regionCode"?: string;
  "regionName"?: string;
  [key: string]: unknown;
}>;
  "regionStats"?: Array<{
  "regionCode"?: string;
  "regionName"?: string;
  "firstShown"?: unknown;
  "lastShown"?: string;
  "impressions"?: {
  [key: string]: unknown;
};
  "platformImpressions"?: Array<unknown>;
  [key: string]: unknown;
}>;
  "variations"?: Array<({
  "destinationUrl"?: string;
  "headline"?: string;
  "description"?: string;
  "allText"?: string;
  "imageUrl"?: string;
  [key: string]: unknown;
}) | ({
  "destinationUrl"?: string;
  "headline"?: string;
  "description"?: string;
  [key: string]: unknown;
})>;
  [key: string]: unknown;
};

export type GetV1GoogleAdLibraryAdvertisersSearchParams = {
  "query": string;
  "region"?: string;
};

export type GetV1GoogleAdLibraryAdvertisersSearchResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "advertisers"?: Array<{
  "name"?: string;
  "advertiser_id"?: string;
  "region"?: string;
  "number_of_ads_estimate"?: number;
  [key: string]: unknown;
}>;
  "websites"?: Array<{
  "domain"?: string;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};

export type GetV1LinkedinAdsSearchParams = {
  "company"?: string;
  "keyword"?: string;
  "companyId"?: string;
  "countries"?: string;
  "startDate"?: string;
  "endDate"?: string;
  "paginationToken"?: string;
};

export type GetV1LinkedinAdsSearchResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "ads"?: Array<({
  "id"?: string;
  "description"?: string;
  "headline"?: unknown;
  "poster"?: string;
  "posterTitle"?: string;
  "promotedBy"?: unknown;
  "targeting"?: {
  "language"?: string;
  "location"?: string;
  "company"?: string;
  [key: string]: unknown;
};
  "image"?: string;
  "video"?: unknown;
  "carouselImages"?: Array<unknown>;
  "adType"?: string;
  "advertiser"?: string;
  "advertiserLinkedinPage"?: string;
  "cta"?: unknown;
  "destinationUrl"?: string;
  "adDuration"?: string;
  "startDate"?: string;
  "endDate"?: string;
  "totalImpressions"?: string;
  "impressionsByCountry"?: Array<unknown>;
  [key: string]: unknown;
}) | ({
  "id"?: string;
  "description"?: string;
  "headline"?: string;
  "poster"?: string;
  "posterTitle"?: string;
  "promotedBy"?: unknown;
  "targeting"?: {
  [key: string]: unknown;
};
  "image"?: unknown;
  "video"?: string;
  "carouselImages"?: Array<unknown>;
  "adType"?: string;
  "advertiser"?: string;
  "advertiserLinkedinPage"?: string;
  "cta"?: string;
  "destinationUrl"?: string;
  "adDuration"?: string;
  "startDate"?: unknown;
  "endDate"?: unknown;
  "totalImpressions"?: unknown;
  "impressionsByCountry"?: Array<unknown>;
  [key: string]: unknown;
})>;
  "paginationToken"?: string;
  "isLastPage"?: boolean;
  "totalAds"?: number;
  [key: string]: unknown;
};

export type GetV1LinkedinAdParams = {
  "url": string;
};

export type GetV1LinkedinAdResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "id"?: string;
  "description"?: string;
  "headline"?: string;
  "poster"?: string;
  "posterTitle"?: string;
  "promotedBy"?: unknown;
  "targeting"?: {
  "language"?: string;
  "location"?: string;
  "audience"?: string;
  [key: string]: unknown;
};
  "image"?: string;
  "adType"?: string;
  "advertiser"?: string;
  "advertiserLinkedinPage"?: string;
  "cta"?: unknown;
  "destinationUrl"?: string;
  "adDuration"?: string;
  "startDate"?: string;
  "endDate"?: string;
  "totalImpressions"?: string;
  "impressionsByCountry"?: Array<{
  "country"?: string;
  "impressions"?: string;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};

export type GetV1TwitterProfileParams = {
  "handle": string;
  "cache_max_age"?: "1d" | "3d" | "7d" | "14d" | "30d";
};

export type GetV1TwitterProfileResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "__typename"?: string;
  "id"?: string;
  "rest_id"?: string;
  "affiliates_highlighted_label"?: {
  "label"?: {
  "url"?: {
  "url"?: string;
  "urlType"?: string;
  [key: string]: unknown;
};
  "badge"?: {
  "url"?: string;
  [key: string]: unknown;
};
  "description"?: string;
  "userLabelType"?: string;
  "userLabelDisplayType"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "is_blue_verified"?: boolean;
  "profile_image_shape"?: string;
  "legacy"?: {
  "created_at"?: string;
  "default_profile"?: boolean;
  "default_profile_image"?: boolean;
  "description"?: string;
  "entities"?: {
  "description"?: {
  "urls"?: Array<{
  "display_url"?: string;
  "expanded_url"?: string;
  "url"?: string;
  "indices"?: Array<number>;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  "url"?: {
  "urls"?: Array<{
  "display_url"?: string;
  "expanded_url"?: string;
  "url"?: string;
  "indices"?: Array<number>;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "fast_followers_count"?: number;
  "favourites_count"?: number;
  "followers_count"?: number;
  "friends_count"?: number;
  "has_custom_timelines"?: boolean;
  "is_translator"?: boolean;
  "listed_count"?: number;
  "location"?: string;
  "media_count"?: number;
  "name"?: string;
  "normal_followers_count"?: number;
  "pinned_tweet_ids_str"?: Array<string>;
  "possibly_sensitive"?: boolean;
  "profile_banner_url"?: string;
  "profile_image_url_https"?: string;
  "profile_interstitial_type"?: string;
  "screen_name"?: string;
  "statuses_count"?: number;
  "translator_type"?: string;
  "url"?: string;
  "verified"?: boolean;
  "withheld_in_countries"?: Array<unknown>;
  [key: string]: unknown;
};
  "tipjar_settings"?: {
  "is_enabled"?: boolean;
  "bandcamp_handle"?: string;
  "bitcoin_handle"?: string;
  "cash_app_handle"?: string;
  "ethereum_handle"?: string;
  "gofundme_handle"?: string;
  "patreon_handle"?: string;
  "pay_pal_handle"?: string;
  "venmo_handle"?: string;
  [key: string]: unknown;
};
  "legacy_extended_profile"?: {
  [key: string]: unknown;
};
  "is_profile_translatable"?: boolean;
  "has_hidden_subscriptions_on_profile"?: boolean;
  "verification_info"?: {
  "is_identity_verified"?: boolean;
  "reason"?: {
  "description"?: {
  "text"?: string;
  "entities"?: Array<{
  "from_index"?: number;
  "to_index"?: number;
  "ref"?: {
  "url"?: string;
  "url_type"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  "verified_since_msec"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "highlights_info"?: {
  "can_highlight_tweets"?: boolean;
  "highlighted_tweets"?: string;
  [key: string]: unknown;
};
  "user_seed_tweet_count"?: number;
  "business_account"?: {
  [key: string]: unknown;
};
  "creator_subscriptions_count"?: number;
  [key: string]: unknown;
};

export type GetV1TwitterUserTweetsParams = {
  "handle": string;
  "trim"?: boolean;
};

export type GetV1TwitterUserTweetsResponse = ({
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "tweets"?: Array<{
  "__typename"?: string;
  "rest_id"?: string;
  "core"?: {
  "user_results"?: {
  "result"?: {
  "__typename"?: string;
  "id"?: string;
  "rest_id"?: string;
  "affiliates_highlighted_label"?: {
  [key: string]: unknown;
};
  "is_blue_verified"?: boolean;
  "profile_image_shape"?: string;
  "legacy"?: {
  "created_at"?: string;
  "default_profile"?: boolean;
  "default_profile_image"?: boolean;
  "description"?: string;
  "entities"?: {
  "description"?: {
  "urls"?: Array<{
  "display_url"?: string;
  "expanded_url"?: string;
  "url"?: string;
  "indices"?: Array<number>;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  "url"?: {
  "urls"?: Array<{
  "display_url"?: string;
  "expanded_url"?: string;
  "url"?: string;
  "indices"?: Array<number>;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "fast_followers_count"?: number;
  "favourites_count"?: number;
  "followers_count"?: number;
  "friends_count"?: number;
  "has_custom_timelines"?: boolean;
  "is_translator"?: boolean;
  "listed_count"?: number;
  "location"?: string;
  "media_count"?: number;
  "name"?: string;
  "normal_followers_count"?: number;
  "pinned_tweet_ids_str"?: Array<string>;
  "possibly_sensitive"?: boolean;
  "profile_banner_url"?: string;
  "profile_image_url_https"?: string;
  "profile_interstitial_type"?: string;
  "screen_name"?: string;
  "statuses_count"?: number;
  "translator_type"?: string;
  "url"?: string;
  "verified"?: boolean;
  "withheld_in_countries"?: Array<unknown>;
  [key: string]: unknown;
};
  "professional"?: {
  "rest_id"?: string;
  "professional_type"?: string;
  "category"?: Array<unknown>;
  [key: string]: unknown;
};
  "tipjar_settings"?: {
  "is_enabled"?: boolean;
  "bandcamp_handle"?: string;
  "bitcoin_handle"?: string;
  "cash_app_handle"?: string;
  "ethereum_handle"?: string;
  "gofundme_handle"?: string;
  "patreon_handle"?: string;
  "pay_pal_handle"?: string;
  "venmo_handle"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "unmention_data"?: {
  [key: string]: unknown;
};
  "edit_control"?: {
  "edit_tweet_ids"?: Array<string>;
  "editable_until_msecs"?: string;
  "is_edit_eligible"?: boolean;
  "edits_remaining"?: string;
  [key: string]: unknown;
};
  "is_translatable"?: boolean;
  "views"?: {
  "count"?: string;
  "state"?: string;
  [key: string]: unknown;
};
  "source"?: string;
  "legacy"?: {
  "bookmark_count"?: number;
  "bookmarked"?: boolean;
  "created_at"?: string;
  "conversation_id_str"?: string;
  "display_text_range"?: Array<number>;
  "entities"?: {
  "hashtags"?: Array<unknown>;
  "media"?: Array<{
  "display_url"?: string;
  "expanded_url"?: string;
  "id_str"?: string;
  "indices"?: Array<number>;
  "media_key"?: string;
  "media_url_https"?: string;
  "type"?: string;
  "url"?: string;
  "ext_media_availability"?: {
  "status"?: string;
  [key: string]: unknown;
};
  "features"?: {
  "large"?: {
  "faces"?: Array<unknown>;
  [key: string]: unknown;
};
  "medium"?: {
  "faces"?: Array<unknown>;
  [key: string]: unknown;
};
  "small"?: {
  "faces"?: Array<unknown>;
  [key: string]: unknown;
};
  "orig"?: {
  "faces"?: Array<unknown>;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "sizes"?: {
  "large"?: {
  "h"?: number;
  "w"?: number;
  "resize"?: string;
  [key: string]: unknown;
};
  "medium"?: {
  "h"?: number;
  "w"?: number;
  "resize"?: string;
  [key: string]: unknown;
};
  "small"?: {
  "h"?: number;
  "w"?: number;
  "resize"?: string;
  [key: string]: unknown;
};
  "thumb"?: {
  "h"?: number;
  "w"?: number;
  "resize"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "original_info"?: {
  "height"?: number;
  "width"?: number;
  "focus_rects"?: Array<{
  "x"?: number;
  "y"?: number;
  "w"?: number;
  "h"?: number;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  "media_results"?: {
  "result"?: {
  "media_key"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  [key: string]: unknown;
}>;
  "symbols"?: Array<unknown>;
  "timestamps"?: Array<unknown>;
  "urls"?: Array<unknown>;
  "user_mentions"?: Array<unknown>;
  [key: string]: unknown;
};
  "extended_entities"?: {
  "media"?: Array<{
  "display_url"?: string;
  "expanded_url"?: string;
  "id_str"?: string;
  "indices"?: Array<number>;
  "media_key"?: string;
  "media_url_https"?: string;
  "type"?: string;
  "url"?: string;
  "ext_media_availability"?: {
  "status"?: string;
  [key: string]: unknown;
};
  "features"?: {
  "large"?: {
  "faces"?: Array<unknown>;
  [key: string]: unknown;
};
  "medium"?: {
  "faces"?: Array<unknown>;
  [key: string]: unknown;
};
  "small"?: {
  "faces"?: Array<unknown>;
  [key: string]: unknown;
};
  "orig"?: {
  "faces"?: Array<unknown>;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "sizes"?: {
  "large"?: {
  "h"?: number;
  "w"?: number;
  "resize"?: string;
  [key: string]: unknown;
};
  "medium"?: {
  "h"?: number;
  "w"?: number;
  "resize"?: string;
  [key: string]: unknown;
};
  "small"?: {
  "h"?: number;
  "w"?: number;
  "resize"?: string;
  [key: string]: unknown;
};
  "thumb"?: {
  "h"?: number;
  "w"?: number;
  "resize"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "original_info"?: {
  "height"?: number;
  "width"?: number;
  "focus_rects"?: Array<{
  "x"?: number;
  "y"?: number;
  "w"?: number;
  "h"?: number;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  "media_results"?: {
  "result"?: {
  "media_key"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  "favorite_count"?: number;
  "favorited"?: boolean;
  "full_text"?: string;
  "is_quote_status"?: boolean;
  "lang"?: string;
  "possibly_sensitive"?: boolean;
  "possibly_sensitive_editable"?: boolean;
  "quote_count"?: number;
  "reply_count"?: number;
  "retweet_count"?: number;
  "retweeted"?: boolean;
  "user_id_str"?: string;
  "id_str"?: string;
  [key: string]: unknown;
};
  "quick_promote_eligibility"?: {
  "eligibility"?: string;
  [key: string]: unknown;
};
  "url"?: string;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
}) | ({
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "tweets"?: Array<{
  "rest_id"?: string;
  "views"?: {
  "count"?: string;
  "state"?: string;
  [key: string]: unknown;
};
  "source"?: string;
  "legacy"?: {
  "bookmark_count"?: number;
  "bookmarked"?: boolean;
  "created_at"?: string;
  "conversation_id_str"?: string;
  "display_text_range"?: Array<number>;
  "entities"?: {
  "hashtags"?: Array<unknown>;
  "symbols"?: Array<unknown>;
  "timestamps"?: Array<unknown>;
  "urls"?: Array<unknown>;
  "user_mentions"?: Array<unknown>;
  [key: string]: unknown;
};
  "favorite_count"?: number;
  "favorited"?: boolean;
  "full_text"?: string;
  "is_quote_status"?: boolean;
  "lang"?: string;
  "quote_count"?: number;
  "reply_count"?: number;
  "retweet_count"?: number;
  "retweeted"?: boolean;
  "user_id_str"?: string;
  "id_str"?: string;
  [key: string]: unknown;
};
  "url"?: string;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
});

export type GetV1TwitterTweetParams = {
  "url": string;
  "trim"?: boolean;
  "cache_max_age"?: "1d" | "3d" | "7d" | "14d" | "30d";
};

export type GetV1TwitterTweetResponse = ({
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "__typename"?: string;
  "rest_id"?: string;
  "core"?: {
  "user_results"?: {
  "result"?: {
  "__typename"?: string;
  "id"?: string;
  "rest_id"?: string;
  "affiliates_highlighted_label"?: {
  [key: string]: unknown;
};
  "is_blue_verified"?: boolean;
  "profile_image_shape"?: string;
  "legacy"?: {
  "created_at"?: string;
  "default_profile"?: boolean;
  "default_profile_image"?: boolean;
  "description"?: string;
  "entities"?: {
  "description"?: {
  "urls"?: Array<{
  "display_url"?: string;
  "expanded_url"?: string;
  "url"?: string;
  "indices"?: Array<number>;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  "url"?: {
  "urls"?: Array<{
  "display_url"?: string;
  "expanded_url"?: string;
  "url"?: string;
  "indices"?: Array<number>;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "fast_followers_count"?: number;
  "favourites_count"?: number;
  "followers_count"?: number;
  "friends_count"?: number;
  "has_custom_timelines"?: boolean;
  "is_translator"?: boolean;
  "listed_count"?: number;
  "location"?: string;
  "media_count"?: number;
  "name"?: string;
  "normal_followers_count"?: number;
  "pinned_tweet_ids_str"?: Array<string>;
  "possibly_sensitive"?: boolean;
  "profile_banner_url"?: string;
  "profile_image_url_https"?: string;
  "profile_interstitial_type"?: string;
  "screen_name"?: string;
  "statuses_count"?: number;
  "translator_type"?: string;
  "url"?: string;
  "verified"?: boolean;
  "withheld_in_countries"?: Array<unknown>;
  [key: string]: unknown;
};
  "professional"?: {
  "rest_id"?: string;
  "professional_type"?: string;
  "category"?: Array<unknown>;
  [key: string]: unknown;
};
  "tipjar_settings"?: {
  "is_enabled"?: boolean;
  "bandcamp_handle"?: string;
  "bitcoin_handle"?: string;
  "cash_app_handle"?: string;
  "ethereum_handle"?: string;
  "gofundme_handle"?: string;
  "patreon_handle"?: string;
  "pay_pal_handle"?: string;
  "venmo_handle"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "unmention_data"?: {
  [key: string]: unknown;
};
  "edit_control"?: {
  "edit_tweet_ids"?: Array<string>;
  "editable_until_msecs"?: string;
  "is_edit_eligible"?: boolean;
  "edits_remaining"?: string;
  [key: string]: unknown;
};
  "is_translatable"?: boolean;
  "views"?: {
  "count"?: string;
  "state"?: string;
  [key: string]: unknown;
};
  "source"?: string;
  "legacy"?: {
  "bookmark_count"?: number;
  "bookmarked"?: boolean;
  "created_at"?: string;
  "conversation_id_str"?: string;
  "display_text_range"?: Array<number>;
  "entities"?: {
  "hashtags"?: Array<unknown>;
  "symbols"?: Array<unknown>;
  "timestamps"?: Array<unknown>;
  "urls"?: Array<{
  "display_url"?: string;
  "expanded_url"?: string;
  "url"?: string;
  "indices"?: Array<number>;
  [key: string]: unknown;
}>;
  "user_mentions"?: Array<unknown>;
  [key: string]: unknown;
};
  "favorite_count"?: number;
  "favorited"?: boolean;
  "full_text"?: string;
  "is_quote_status"?: boolean;
  "lang"?: string;
  "possibly_sensitive"?: boolean;
  "possibly_sensitive_editable"?: boolean;
  "quote_count"?: number;
  "reply_count"?: number;
  "retweet_count"?: number;
  "retweeted"?: boolean;
  "user_id_str"?: string;
  "id_str"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
}) | ({
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "rest_id"?: string;
  "views"?: {
  "count"?: string;
  "state"?: string;
  [key: string]: unknown;
};
  "source"?: string;
  "legacy"?: {
  "bookmark_count"?: number;
  "bookmarked"?: boolean;
  "created_at"?: string;
  "conversation_id_str"?: string;
  "display_text_range"?: Array<number>;
  "entities"?: {
  "hashtags"?: Array<unknown>;
  "media"?: Array<{
  "display_url"?: string;
  "expanded_url"?: string;
  "id_str"?: string;
  "indices"?: Array<number>;
  "media_key"?: string;
  "media_url_https"?: string;
  "type"?: string;
  "url"?: string;
  "ext_media_availability"?: {
  "status"?: string;
  [key: string]: unknown;
};
  "allow_download_status"?: {
  "allow_download"?: boolean;
  [key: string]: unknown;
};
  "media_results"?: {
  "result"?: {
  "media_key"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  [key: string]: unknown;
}>;
  "symbols"?: Array<unknown>;
  "timestamps"?: Array<unknown>;
  "urls"?: Array<unknown>;
  "user_mentions"?: Array<unknown>;
  [key: string]: unknown;
};
  "extended_entities"?: {
  "media"?: Array<{
  "display_url"?: string;
  "expanded_url"?: string;
  "id_str"?: string;
  "indices"?: Array<number>;
  "media_key"?: string;
  "media_url_https"?: string;
  "type"?: string;
  "url"?: string;
  "ext_media_availability"?: {
  "status"?: string;
  [key: string]: unknown;
};
  "allow_download_status"?: {
  "allow_download"?: boolean;
  [key: string]: unknown;
};
  "media_results"?: {
  "result"?: {
  "media_key"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  "favorite_count"?: number;
  "favorited"?: boolean;
  "full_text"?: string;
  "is_quote_status"?: boolean;
  "lang"?: string;
  "possibly_sensitive"?: boolean;
  "possibly_sensitive_editable"?: boolean;
  "quote_count"?: number;
  "reply_count"?: number;
  "retweet_count"?: number;
  "retweeted"?: boolean;
  "user_id_str"?: string;
  "id_str"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
});

export type GetV1TwitterTweetTranscriptParams = {
  "url": string;
  "cache_max_age"?: "1d" | "3d" | "7d" | "14d" | "30d";
};

export type GetV1TwitterTweetTranscriptResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "transcript"?: string;
  [key: string]: unknown;
};

export type GetV1TwitterCommunityParams = {
  "url": string;
};

export type GetV1TwitterCommunityResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "__typename"?: string;
  "is_member"?: boolean;
  "name"?: string;
  "role"?: string;
  "rest_id"?: string;
  "actions"?: {
  "join_action_result"?: {
  "__typename"?: string;
  [key: string]: unknown;
};
  "id"?: string;
  [key: string]: unknown;
};
  "description"?: string;
  "creator_results"?: {
  "result"?: {
  "__typename"?: string;
  "id"?: string;
  "is_blue_verified"?: boolean;
  "core"?: {
  "screen_name"?: string;
  [key: string]: unknown;
};
  "verification"?: {
  "verified"?: boolean;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "id"?: string;
  [key: string]: unknown;
};
  "join_policy"?: string;
  "created_at"?: number;
  "rules"?: Array<({
  "rest_id"?: string;
  "description"?: string;
  "name"?: string;
  "id"?: string;
  [key: string]: unknown;
}) | ({
  "rest_id"?: string;
  "name"?: string;
  "id"?: string;
  [key: string]: unknown;
})>;
  "members_facepile_results"?: Array<{
  "result"?: {
  "__typename"?: string;
  "avatar"?: {
  "image_url"?: string;
  [key: string]: unknown;
};
  "id"?: string;
  [key: string]: unknown;
};
  "id"?: string;
  [key: string]: unknown;
}>;
  "member_count"?: number;
  "id"?: string;
  [key: string]: unknown;
};

export type GetV1TwitterCommunityTweetsParams = {
  "url": string;
};

export type GetV1TwitterCommunityTweetsResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "tweets"?: Array<{
  "id"?: string;
  "source"?: string;
  "view_count"?: string;
  "bookmark_count"?: number;
  "bookmarked"?: boolean;
  "created_at"?: string;
  "conversation_id_str"?: string;
  "display_text_range"?: Array<number>;
  "favorite_count"?: number;
  "favorited"?: boolean;
  "full_text"?: string;
  "is_quote_status"?: boolean;
  "lang"?: string;
  "possibly_sensitive"?: boolean;
  "possibly_sensitive_editable"?: boolean;
  "quote_count"?: number;
  "reply_count"?: number;
  "retweet_count"?: number;
  "retweeted"?: boolean;
  "user_id_str"?: string;
  "id_str"?: string;
  "user"?: {
  "__typename"?: string;
  "id"?: string;
  "rest_id"?: string;
  "affiliates_highlighted_label"?: {
  [key: string]: unknown;
};
  "avatar"?: {
  "image_url"?: string;
  [key: string]: unknown;
};
  "core"?: {
  "created_at"?: string;
  "name"?: string;
  "screen_name"?: string;
  [key: string]: unknown;
};
  "dm_permissions"?: {
  [key: string]: unknown;
};
  "is_blue_verified"?: boolean;
  "legacy"?: {
  "default_profile"?: boolean;
  "default_profile_image"?: boolean;
  "description"?: string;
  "entities"?: {
  "description"?: {
  "urls"?: Array<unknown>;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "fast_followers_count"?: number;
  "favourites_count"?: number;
  "followers_count"?: number;
  "friends_count"?: number;
  "has_custom_timelines"?: boolean;
  "is_translator"?: boolean;
  "listed_count"?: number;
  "media_count"?: number;
  "normal_followers_count"?: number;
  "pinned_tweet_ids_str"?: Array<string>;
  "possibly_sensitive"?: boolean;
  "profile_interstitial_type"?: string;
  "statuses_count"?: number;
  "translator_type"?: string;
  "withheld_in_countries"?: Array<unknown>;
  [key: string]: unknown;
};
  "location"?: {
  "location"?: string;
  [key: string]: unknown;
};
  "media_permissions"?: {
  [key: string]: unknown;
};
  "parody_commentary_fan_label"?: string;
  "profile_image_shape"?: string;
  "professional"?: {
  "rest_id"?: string;
  "professional_type"?: string;
  "category"?: Array<{
  "id"?: number;
  "name"?: string;
  "icon_name"?: string;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  "privacy"?: {
  "protected"?: boolean;
  [key: string]: unknown;
};
  "relationship_perspectives"?: {
  [key: string]: unknown;
};
  "tipjar_settings"?: {
  "is_enabled"?: boolean;
  "bandcamp_handle"?: string;
  "bitcoin_handle"?: string;
  "cash_app_handle"?: string;
  "ethereum_handle"?: string;
  "gofundme_handle"?: string;
  "patreon_handle"?: string;
  "pay_pal_handle"?: string;
  "venmo_handle"?: string;
  [key: string]: unknown;
};
  "verification"?: {
  "verified"?: boolean;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};

export type GetV1RedditSubredditDetailsParams = {
  "subreddit"?: string;
  "url"?: string;
  "cache_max_age"?: "1d" | "3d" | "7d" | "14d" | "30d";
};

export type GetV1RedditSubredditDetailsResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "subreddit_id"?: string;
  "display_name"?: string;
  "weekly_active_users"?: number;
  "weekly_contributions"?: number;
  "rules"?: string;
  "description"?: string;
  "header_img"?: unknown;
  "icon_img"?: string;
  "subscribers"?: number;
  "advertiser_category"?: string;
  "created_at"?: string;
  "submit_text"?: string;
  [key: string]: unknown;
};

export type GetV1RedditSubredditParams = {
  "subreddit": string;
  "timeframe"?: "all" | "day" | "week" | "month" | "year";
  "sort"?: "best" | "hot" | "new" | "top" | "rising";
  "after"?: string;
  "trim"?: boolean;
  "cache_max_age"?: "1d" | "3d" | "7d" | "14d" | "30d";
};

export type GetV1RedditSubredditResponse = ({
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "posts"?: Array<{
  "id"?: string;
  "author"?: string;
  "author_fullname"?: string;
  "subreddit"?: string;
  "title"?: string;
  "link_flair_text"?: unknown;
  "selftext"?: string;
  "selftext_html"?: string;
  "downs"?: number;
  "name"?: string;
  "upvote_ratio"?: number;
  "ups"?: number;
  "total_awards_received"?: number;
  "score"?: number;
  "created"?: number;
  "created_utc"?: number;
  "created_at_iso"?: string;
  "num_comments"?: number;
  "url"?: string;
  "permalink"?: string;
  "subreddit_subscribers"?: unknown;
  "is_video"?: boolean;
  "over_18"?: boolean;
  "spoiler"?: boolean;
  "domain"?: string;
  "subreddit_id"?: string;
  "post_hint"?: string;
  [key: string]: unknown;
}>;
  "after"?: string;
  [key: string]: unknown;
}) | ({
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "posts"?: Array<{
  "id"?: string;
  "author"?: string;
  "author_fullname"?: string;
  "subreddit"?: string;
  "title"?: string;
  "link_flair_text"?: unknown;
  "selftext"?: string;
  "selftext_html"?: string;
  "downs"?: number;
  "name"?: string;
  "upvote_ratio"?: number;
  "ups"?: number;
  "total_awards_received"?: number;
  "score"?: number;
  "created"?: number;
  "num_comments"?: number;
  "url"?: string;
  "subreddit_subscribers"?: number;
  "is_video"?: boolean;
  "created_utc"?: number;
  [key: string]: unknown;
}>;
  "after"?: string;
  [key: string]: unknown;
});

export type GetV1RedditSubredditSearchParams = {
  "subreddit": string;
  "query"?: string;
  "sort"?: "relevance" | "hot" | "top" | "new" | "comments";
  "timeframe"?: "all" | "year" | "month" | "week" | "day" | "hour";
  "cursor"?: string;
};

export type GetV1RedditSubredditSearchResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "posts"?: Array<{
  "id"?: string;
  "post_id"?: string;
  "title"?: string;
  "url"?: string;
  "permalink"?: string;
  "nsfw"?: boolean;
  "spoiler"?: boolean;
  "is_crosspost"?: boolean;
  "subreddit"?: {
  "id"?: string;
  "name"?: string;
  "nsfw"?: boolean;
  "quarantined"?: boolean;
  "icon"?: string;
  "banner"?: unknown;
  "description"?: string;
  "weekly_visitors"?: number;
  "weekly_contributions"?: number;
  [key: string]: unknown;
};
  "votes"?: number;
  "num_comments"?: number;
  "created_at"?: string;
  "created_at_iso"?: string;
  "thumbnail"?: unknown;
  "thumbnail_blurred"?: boolean;
  "position"?: number;
  "relative_position"?: number;
  [key: string]: unknown;
}>;
  "comments"?: Array<{
  "id"?: string;
  "post_id"?: string;
  "parent_comment_id"?: unknown;
  "is_reply_to_comment"?: boolean;
  "author"?: string;
  "author_avatar"?: unknown;
  "author_nsfw"?: boolean;
  "body"?: string;
  "body_html"?: string;
  "images"?: Array<unknown>;
  "votes"?: number;
  "url"?: string;
  "permalink"?: string;
  "created_at"?: string;
  "created_at_iso"?: string;
  "post"?: {
  "id"?: string;
  "title"?: string;
  "url"?: string;
  "permalink"?: string;
  "nsfw"?: boolean;
  "spoiler"?: boolean;
  "votes"?: number;
  "num_comments"?: number;
  "created_at"?: string;
  "created_at_iso"?: string;
  [key: string]: unknown;
};
  "subreddit"?: {
  "id"?: string;
  "name"?: string;
  "nsfw"?: boolean;
  "quarantined"?: boolean;
  "icon"?: string;
  [key: string]: unknown;
};
  "position"?: number;
  [key: string]: unknown;
}>;
  "media"?: Array<{
  "id"?: string;
  "title"?: string;
  "url"?: string;
  "permalink"?: string;
  "media_type"?: string;
  "video"?: unknown;
  "image"?: {
  "src"?: string;
  "width"?: number;
  "height"?: number;
  "resolutions"?: Array<{
  "url"?: string;
  "width"?: number;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  "gallery_count"?: unknown;
  "aspect_ratio"?: number;
  "nsfw"?: boolean;
  "spoiler"?: boolean;
  "is_blurred"?: boolean;
  "subreddit"?: {
  "id"?: string;
  "name"?: string;
  "nsfw"?: boolean;
  "quarantined"?: boolean;
  [key: string]: unknown;
};
  "position"?: number;
  "safe_search"?: string;
  [key: string]: unknown;
}>;
  "cursor"?: string;
  [key: string]: unknown;
};

export type GetV1RedditPostParams = {
  "url": string;
};

export type GetV1RedditPostResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "id"?: string;
  "author"?: string;
  "author_fullname"?: string;
  "subreddit"?: string;
  "title"?: string;
  "selftext"?: string;
  "downs"?: number;
  "name"?: string;
  "upvote_ratio"?: number;
  "ups"?: number;
  "total_awards_received"?: number;
  "score"?: number;
  "created"?: number;
  "created_utc"?: number;
  "created_at_iso"?: string;
  "num_comments"?: number;
  "url"?: string;
  "permalink"?: string;
  "subreddit_subscribers"?: unknown;
  "is_video"?: boolean;
  "archived"?: boolean;
  "locked"?: boolean;
  "over_18"?: boolean;
  "spoiler"?: boolean;
  [key: string]: unknown;
};

export type GetV1RedditPostCommentsParams = {
  "url": string;
  "cursor"?: string;
  "trim"?: boolean;
};

export type GetV1RedditPostCommentsResponse = ({
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "post"?: {
  "approved_at_utc"?: unknown;
  "subreddit"?: string;
  "selftext"?: string;
  "user_reports"?: Array<unknown>;
  "saved"?: boolean;
  "mod_reason_title"?: unknown;
  "gilded"?: number;
  "clicked"?: boolean;
  "title"?: string;
  "link_flair_richtext"?: Array<unknown>;
  "subreddit_name_prefixed"?: string;
  "hidden"?: boolean;
  "pwls"?: number;
  "link_flair_css_class"?: unknown;
  "downs"?: number;
  "top_awarded_type"?: unknown;
  "hide_score"?: boolean;
  "name"?: string;
  "quarantine"?: boolean;
  "link_flair_text_color"?: string;
  "upvote_ratio"?: number;
  "author_flair_background_color"?: unknown;
  "subreddit_type"?: string;
  "ups"?: number;
  "total_awards_received"?: number;
  "media_embed"?: {
  [key: string]: unknown;
};
  "author_flair_template_id"?: unknown;
  "is_original_content"?: boolean;
  "author_fullname"?: string;
  "secure_media"?: unknown;
  "is_reddit_media_domain"?: boolean;
  "is_meta"?: boolean;
  "category"?: unknown;
  "secure_media_embed"?: {
  [key: string]: unknown;
};
  "link_flair_text"?: unknown;
  "can_mod_post"?: boolean;
  "score"?: number;
  "approved_by"?: unknown;
  "is_created_from_ads_ui"?: boolean;
  "author_premium"?: boolean;
  "thumbnail"?: string;
  "edited"?: number;
  "author_flair_css_class"?: unknown;
  "author_flair_richtext"?: Array<unknown>;
  "gildings"?: {
  [key: string]: unknown;
};
  "content_categories"?: unknown;
  "is_self"?: boolean;
  "mod_note"?: unknown;
  "created"?: number;
  "link_flair_type"?: string;
  "wls"?: number;
  "removed_by_category"?: unknown;
  "banned_by"?: unknown;
  "author_flair_type"?: string;
  "domain"?: string;
  "allow_live_comments"?: boolean;
  "selftext_html"?: unknown;
  "likes"?: unknown;
  "suggested_sort"?: unknown;
  "banned_at_utc"?: unknown;
  "view_count"?: unknown;
  "archived"?: boolean;
  "no_follow"?: boolean;
  "is_crosspostable"?: boolean;
  "pinned"?: boolean;
  "over_18"?: boolean;
  "all_awardings"?: Array<unknown>;
  "awarders"?: Array<unknown>;
  "media_only"?: boolean;
  "can_gild"?: boolean;
  "spoiler"?: boolean;
  "locked"?: boolean;
  "author_flair_text"?: unknown;
  "treatment_tags"?: Array<unknown>;
  "visited"?: boolean;
  "removed_by"?: unknown;
  "num_reports"?: unknown;
  "distinguished"?: unknown;
  "subreddit_id"?: string;
  "author_is_blocked"?: boolean;
  "mod_reason_by"?: unknown;
  "removal_reason"?: unknown;
  "link_flair_background_color"?: string;
  "id"?: string;
  "is_robot_indexable"?: boolean;
  "num_duplicates"?: number;
  "report_reasons"?: unknown;
  "author"?: string;
  "discussion_type"?: unknown;
  "num_comments"?: number;
  "send_replies"?: boolean;
  "media"?: unknown;
  "contest_mode"?: boolean;
  "author_patreon_flair"?: boolean;
  "author_flair_text_color"?: unknown;
  "permalink"?: string;
  "stickied"?: boolean;
  "url"?: string;
  "subreddit_subscribers"?: number;
  "created_utc"?: number;
  "num_crossposts"?: number;
  "mod_reports"?: Array<unknown>;
  "is_video"?: boolean;
  [key: string]: unknown;
};
  "comments"?: Array<{
  "url"?: string;
  "created_utc"?: number;
  "created_at_iso"?: string;
  "subreddit_id"?: string;
  "approved_at_utc"?: unknown;
  "author_is_blocked"?: boolean;
  "comment_type"?: unknown;
  "awarders"?: Array<unknown>;
  "mod_reason_by"?: unknown;
  "banned_by"?: unknown;
  "author_flair_type"?: string;
  "total_awards_received"?: number;
  "subreddit"?: string;
  "author_flair_template_id"?: unknown;
  "likes"?: unknown;
  "replies"?: {
  "items"?: Array<{
  "url"?: string;
  "created_utc"?: number;
  "created_at_iso"?: string;
  "subreddit_id"?: string;
  "approved_at_utc"?: unknown;
  "author_is_blocked"?: boolean;
  "comment_type"?: unknown;
  "awarders"?: Array<unknown>;
  "mod_reason_by"?: unknown;
  "banned_by"?: unknown;
  "author_flair_type"?: string;
  "total_awards_received"?: number;
  "subreddit"?: string;
  "author_flair_template_id"?: unknown;
  "likes"?: unknown;
  "replies"?: {
  "items"?: Array<{
  "url"?: string;
  "created_utc"?: number;
  "created_at_iso"?: string;
  "total_awards_received"?: number;
  "approved_at_utc"?: unknown;
  "author_is_blocked"?: boolean;
  "comment_type"?: unknown;
  "awarders"?: Array<unknown>;
  "mod_reason_by"?: unknown;
  "banned_by"?: unknown;
  "ups"?: number;
  "removal_reason"?: unknown;
  "link_id"?: string;
  "author_flair_template_id"?: unknown;
  "likes"?: unknown;
  "replies"?: {
  "items"?: Array<{
  "url"?: string;
  "created_utc"?: number;
  "created_at_iso"?: string;
  "subreddit_id"?: string;
  "approved_at_utc"?: unknown;
  "author_is_blocked"?: boolean;
  "comment_type"?: unknown;
  "awarders"?: Array<unknown>;
  "mod_reason_by"?: unknown;
  "banned_by"?: unknown;
  "author_flair_type"?: string;
  "total_awards_received"?: number;
  "subreddit"?: string;
  "author_flair_template_id"?: unknown;
  "likes"?: unknown;
  "replies"?: {
  "items"?: Array<unknown>;
  "more"?: {
  "has_more"?: boolean;
  "next_cursor"?: unknown;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "user_reports"?: Array<unknown>;
  "saved"?: boolean;
  "id"?: string;
  "banned_at_utc"?: unknown;
  "mod_reason_title"?: unknown;
  "gilded"?: number;
  "archived"?: boolean;
  "collapsed_reason_code"?: unknown;
  "no_follow"?: boolean;
  "author"?: string;
  "can_mod_post"?: boolean;
  "send_replies"?: boolean;
  "parent_id"?: string;
  "score"?: number;
  "author_fullname"?: string;
  "removal_reason"?: unknown;
  "approved_by"?: unknown;
  "mod_note"?: unknown;
  "all_awardings"?: Array<unknown>;
  "collapsed"?: boolean;
  "body"?: string;
  "edited"?: boolean;
  "top_awarded_type"?: unknown;
  "author_flair_css_class"?: unknown;
  "name"?: string;
  "is_submitter"?: boolean;
  "downs"?: number;
  "author_flair_richtext"?: Array<unknown>;
  "author_patreon_flair"?: boolean;
  "body_html"?: string;
  "gildings"?: {
  [key: string]: unknown;
};
  "collapsed_reason"?: unknown;
  "distinguished"?: unknown;
  "associated_award"?: unknown;
  "stickied"?: boolean;
  "author_premium"?: boolean;
  "can_gild"?: boolean;
  "link_id"?: string;
  "unrepliable_reason"?: unknown;
  "author_flair_text_color"?: unknown;
  "score_hidden"?: boolean;
  "permalink"?: string;
  "subreddit_type"?: string;
  "locked"?: boolean;
  "report_reasons"?: unknown;
  "created"?: number;
  "author_flair_text"?: unknown;
  "treatment_tags"?: Array<unknown>;
  "subreddit_name_prefixed"?: string;
  "controversiality"?: number;
  "depth"?: number;
  "author_flair_background_color"?: unknown;
  "collapsed_because_crowd_control"?: unknown;
  "mod_reports"?: Array<unknown>;
  "num_reports"?: unknown;
  "ups"?: number;
  [key: string]: unknown;
}>;
  "more"?: {
  "has_more"?: boolean;
  "cursor"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "user_reports"?: Array<unknown>;
  "saved"?: boolean;
  "id"?: string;
  "banned_at_utc"?: unknown;
  "mod_reason_title"?: unknown;
  "gilded"?: number;
  "archived"?: boolean;
  "collapsed_reason_code"?: unknown;
  "no_follow"?: boolean;
  "author"?: string;
  "can_mod_post"?: boolean;
  "send_replies"?: boolean;
  "parent_id"?: string;
  "score"?: number;
  "approved_by"?: unknown;
  "report_reasons"?: unknown;
  "all_awardings"?: Array<unknown>;
  "subreddit_id"?: string;
  "body"?: string;
  "edited"?: boolean;
  "author_flair_css_class"?: unknown;
  "downs"?: number;
  "is_submitter"?: boolean;
  "body_html"?: string;
  "gildings"?: {
  [key: string]: unknown;
};
  "collapsed_reason"?: unknown;
  "associated_award"?: unknown;
  "stickied"?: boolean;
  "subreddit_type"?: string;
  "can_gild"?: boolean;
  "top_awarded_type"?: unknown;
  "unrepliable_reason"?: unknown;
  "author_flair_text_color"?: string;
  "score_hidden"?: boolean;
  "permalink"?: string;
  "num_reports"?: unknown;
  "locked"?: boolean;
  "name"?: string;
  "created"?: number;
  "subreddit"?: string;
  "author_flair_text"?: unknown;
  "treatment_tags"?: Array<unknown>;
  "collapsed"?: boolean;
  "subreddit_name_prefixed"?: string;
  "controversiality"?: number;
  "depth"?: number;
  "author_flair_background_color"?: string;
  "collapsed_because_crowd_control"?: unknown;
  "mod_reports"?: Array<unknown>;
  "mod_note"?: unknown;
  "distinguished"?: unknown;
  [key: string]: unknown;
}>;
  "more"?: {
  "has_more"?: boolean;
  "cursor"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "user_reports"?: Array<unknown>;
  "saved"?: boolean;
  "id"?: string;
  "banned_at_utc"?: unknown;
  "mod_reason_title"?: unknown;
  "gilded"?: number;
  "archived"?: boolean;
  "collapsed_reason_code"?: unknown;
  "no_follow"?: boolean;
  "author"?: string;
  "can_mod_post"?: boolean;
  "send_replies"?: boolean;
  "parent_id"?: string;
  "score"?: number;
  "author_fullname"?: string;
  "removal_reason"?: unknown;
  "approved_by"?: unknown;
  "mod_note"?: unknown;
  "all_awardings"?: Array<unknown>;
  "body"?: string;
  "edited"?: boolean;
  "top_awarded_type"?: unknown;
  "author_flair_css_class"?: unknown;
  "name"?: string;
  "is_submitter"?: boolean;
  "downs"?: number;
  "author_flair_richtext"?: Array<unknown>;
  "author_patreon_flair"?: boolean;
  "body_html"?: string;
  "gildings"?: {
  [key: string]: unknown;
};
  "collapsed_reason"?: unknown;
  "distinguished"?: unknown;
  "associated_award"?: unknown;
  "stickied"?: boolean;
  "author_premium"?: boolean;
  "can_gild"?: boolean;
  "link_id"?: string;
  "unrepliable_reason"?: unknown;
  "author_flair_text_color"?: unknown;
  "score_hidden"?: boolean;
  "permalink"?: string;
  "subreddit_type"?: string;
  "locked"?: boolean;
  "report_reasons"?: unknown;
  "created"?: number;
  "author_flair_text"?: unknown;
  "treatment_tags"?: Array<unknown>;
  "collapsed"?: boolean;
  "subreddit_name_prefixed"?: string;
  "controversiality"?: number;
  "depth"?: number;
  "author_flair_background_color"?: unknown;
  "collapsed_because_crowd_control"?: unknown;
  "mod_reports"?: Array<unknown>;
  "num_reports"?: unknown;
  "ups"?: number;
  [key: string]: unknown;
}>;
  "more"?: {
  "has_more"?: boolean;
  "cursor"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "user_reports"?: Array<unknown>;
  "saved"?: boolean;
  "id"?: string;
  "banned_at_utc"?: unknown;
  "mod_reason_title"?: unknown;
  "gilded"?: number;
  "archived"?: boolean;
  "collapsed_reason_code"?: unknown;
  "no_follow"?: boolean;
  "author"?: string;
  "can_mod_post"?: boolean;
  "send_replies"?: boolean;
  "parent_id"?: string;
  "score"?: number;
  "author_fullname"?: string;
  "approved_by"?: unknown;
  "mod_note"?: unknown;
  "all_awardings"?: Array<unknown>;
  "collapsed"?: boolean;
  "body"?: string;
  "edited"?: boolean;
  "top_awarded_type"?: unknown;
  "author_flair_css_class"?: unknown;
  "name"?: string;
  "is_submitter"?: boolean;
  "downs"?: number;
  "author_flair_richtext"?: Array<unknown>;
  "author_patreon_flair"?: boolean;
  "body_html"?: string;
  "removal_reason"?: unknown;
  "collapsed_reason"?: unknown;
  "distinguished"?: unknown;
  "associated_award"?: unknown;
  "stickied"?: boolean;
  "author_premium"?: boolean;
  "can_gild"?: boolean;
  "gildings"?: {
  [key: string]: unknown;
};
  "unrepliable_reason"?: unknown;
  "author_flair_text_color"?: unknown;
  "score_hidden"?: boolean;
  "permalink"?: string;
  "subreddit_type"?: string;
  "locked"?: boolean;
  "report_reasons"?: unknown;
  "created"?: number;
  "author_flair_text"?: unknown;
  "treatment_tags"?: Array<unknown>;
  "link_id"?: string;
  "subreddit_name_prefixed"?: string;
  "controversiality"?: number;
  "depth"?: number;
  "author_flair_background_color"?: unknown;
  "collapsed_because_crowd_control"?: unknown;
  "mod_reports"?: Array<unknown>;
  "num_reports"?: unknown;
  "ups"?: number;
  [key: string]: unknown;
}>;
  "more"?: {
  "has_more"?: boolean;
  "cursor"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
}) | ({
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "comments"?: Array<{
  "id"?: string;
  "author"?: string;
  "author_fullname"?: string;
  "body"?: string;
  "name"?: string;
  "created_utc"?: number;
  "created_at_iso"?: string;
  "parent_id"?: string;
  "url"?: string;
  "replies"?: {
  "items"?: Array<({
  "url"?: string;
  "created_utc"?: number;
  "created_at_iso"?: string;
  "subreddit_id"?: string;
  "approved_at_utc"?: unknown;
  "author_is_blocked"?: boolean;
  "comment_type"?: unknown;
  "awarders"?: Array<unknown>;
  "mod_reason_by"?: unknown;
  "banned_by"?: unknown;
  "author_flair_type"?: string;
  "total_awards_received"?: number;
  "subreddit"?: string;
  "author_flair_template_id"?: unknown;
  "likes"?: unknown;
  "replies"?: {
  "items"?: Array<unknown>;
  "more"?: {
  "has_more"?: boolean;
  "next_cursor"?: unknown;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "user_reports"?: Array<unknown>;
  "saved"?: boolean;
  "id"?: string;
  "banned_at_utc"?: unknown;
  "mod_reason_title"?: unknown;
  "gilded"?: number;
  "archived"?: boolean;
  "collapsed_reason_code"?: unknown;
  "no_follow"?: boolean;
  "author"?: string;
  "can_mod_post"?: boolean;
  "send_replies"?: boolean;
  "parent_id"?: string;
  "score"?: number;
  "author_fullname"?: string;
  "removal_reason"?: unknown;
  "approved_by"?: unknown;
  "mod_note"?: unknown;
  "all_awardings"?: Array<unknown>;
  "body"?: string;
  "edited"?: boolean;
  "top_awarded_type"?: unknown;
  "author_flair_css_class"?: unknown;
  "name"?: string;
  "is_submitter"?: boolean;
  "downs"?: number;
  "author_flair_richtext"?: Array<unknown>;
  "author_patreon_flair"?: boolean;
  "body_html"?: string;
  "gildings"?: {
  [key: string]: unknown;
};
  "collapsed_reason"?: unknown;
  "distinguished"?: unknown;
  "associated_award"?: unknown;
  "stickied"?: boolean;
  "author_premium"?: boolean;
  "can_gild"?: boolean;
  "link_id"?: string;
  "unrepliable_reason"?: unknown;
  "author_flair_text_color"?: unknown;
  "score_hidden"?: boolean;
  "permalink"?: string;
  "subreddit_type"?: string;
  "locked"?: boolean;
  "report_reasons"?: unknown;
  "created"?: number;
  "author_flair_text"?: unknown;
  "treatment_tags"?: Array<unknown>;
  "collapsed"?: boolean;
  "subreddit_name_prefixed"?: string;
  "controversiality"?: number;
  "depth"?: number;
  "author_flair_background_color"?: unknown;
  "collapsed_because_crowd_control"?: unknown;
  "mod_reports"?: Array<unknown>;
  "num_reports"?: unknown;
  "ups"?: number;
  [key: string]: unknown;
}) | ({
  "url"?: string;
  "created_utc"?: number;
  "created_at_iso"?: string;
  "subreddit_id"?: string;
  "approved_at_utc"?: unknown;
  "author_is_blocked"?: boolean;
  "comment_type"?: unknown;
  "awarders"?: Array<unknown>;
  "mod_reason_by"?: unknown;
  "banned_by"?: unknown;
  "author_flair_type"?: string;
  "total_awards_received"?: number;
  "subreddit"?: string;
  "author_flair_template_id"?: unknown;
  "likes"?: unknown;
  "replies"?: {
  "items"?: Array<{
  "url"?: string;
  "created_utc"?: number;
  "created_at_iso"?: string;
  "subreddit_id"?: string;
  "approved_at_utc"?: unknown;
  "author_is_blocked"?: boolean;
  "comment_type"?: unknown;
  "awarders"?: Array<unknown>;
  "mod_reason_by"?: unknown;
  "banned_by"?: unknown;
  "author_flair_type"?: string;
  "total_awards_received"?: number;
  "subreddit"?: string;
  "author_flair_template_id"?: unknown;
  "likes"?: unknown;
  "replies"?: {
  "items"?: Array<unknown>;
  "more"?: {
  "has_more"?: boolean;
  "next_cursor"?: unknown;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "user_reports"?: Array<unknown>;
  "saved"?: boolean;
  "id"?: string;
  "banned_at_utc"?: unknown;
  "mod_reason_title"?: unknown;
  "gilded"?: number;
  "archived"?: boolean;
  "collapsed_reason_code"?: unknown;
  "no_follow"?: boolean;
  "author"?: string;
  "can_mod_post"?: boolean;
  "send_replies"?: boolean;
  "parent_id"?: string;
  "score"?: number;
  "author_fullname"?: string;
  "removal_reason"?: unknown;
  "approved_by"?: unknown;
  "mod_note"?: unknown;
  "all_awardings"?: Array<unknown>;
  "body"?: string;
  "edited"?: boolean;
  "top_awarded_type"?: unknown;
  "downs"?: number;
  "author_flair_css_class"?: unknown;
  "name"?: string;
  "is_submitter"?: boolean;
  "collapsed"?: boolean;
  "author_flair_richtext"?: Array<unknown>;
  "author_patreon_flair"?: boolean;
  "body_html"?: string;
  "gildings"?: {
  [key: string]: unknown;
};
  "collapsed_reason"?: unknown;
  "distinguished"?: unknown;
  "associated_award"?: unknown;
  "stickied"?: boolean;
  "author_premium"?: boolean;
  "can_gild"?: boolean;
  "link_id"?: string;
  "unrepliable_reason"?: unknown;
  "author_flair_text_color"?: unknown;
  "score_hidden"?: boolean;
  "permalink"?: string;
  "subreddit_type"?: string;
  "locked"?: boolean;
  "report_reasons"?: unknown;
  "created"?: number;
  "author_flair_text"?: unknown;
  "treatment_tags"?: Array<unknown>;
  "subreddit_name_prefixed"?: string;
  "controversiality"?: number;
  "depth"?: number;
  "author_flair_background_color"?: unknown;
  "collapsed_because_crowd_control"?: unknown;
  "mod_reports"?: Array<unknown>;
  "num_reports"?: unknown;
  "ups"?: number;
  [key: string]: unknown;
}>;
  "more"?: {
  "has_more"?: boolean;
  "next_cursor"?: unknown;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "user_reports"?: Array<unknown>;
  "saved"?: boolean;
  "id"?: string;
  "banned_at_utc"?: unknown;
  "mod_reason_title"?: unknown;
  "gilded"?: number;
  "archived"?: boolean;
  "collapsed_reason_code"?: unknown;
  "no_follow"?: boolean;
  "author"?: string;
  "can_mod_post"?: boolean;
  "send_replies"?: boolean;
  "parent_id"?: string;
  "score"?: number;
  "author_fullname"?: string;
  "removal_reason"?: unknown;
  "approved_by"?: unknown;
  "mod_note"?: unknown;
  "all_awardings"?: Array<unknown>;
  "body"?: string;
  "edited"?: boolean;
  "top_awarded_type"?: unknown;
  "author_flair_css_class"?: unknown;
  "name"?: string;
  "is_submitter"?: boolean;
  "downs"?: number;
  "author_flair_richtext"?: Array<unknown>;
  "author_patreon_flair"?: boolean;
  "body_html"?: string;
  "gildings"?: {
  [key: string]: unknown;
};
  "collapsed_reason"?: unknown;
  "distinguished"?: unknown;
  "associated_award"?: unknown;
  "stickied"?: boolean;
  "author_premium"?: boolean;
  "can_gild"?: boolean;
  "link_id"?: string;
  "unrepliable_reason"?: unknown;
  "author_flair_text_color"?: unknown;
  "score_hidden"?: boolean;
  "permalink"?: string;
  "subreddit_type"?: string;
  "locked"?: boolean;
  "report_reasons"?: unknown;
  "created"?: number;
  "author_flair_text"?: unknown;
  "treatment_tags"?: Array<unknown>;
  "collapsed"?: boolean;
  "subreddit_name_prefixed"?: string;
  "controversiality"?: number;
  "depth"?: number;
  "author_flair_background_color"?: unknown;
  "collapsed_because_crowd_control"?: unknown;
  "mod_reports"?: Array<unknown>;
  "num_reports"?: unknown;
  "ups"?: number;
  [key: string]: unknown;
}) | ({
  "url"?: string;
  "created_utc"?: number;
  "created_at_iso"?: string;
  "subreddit_id"?: string;
  "approved_at_utc"?: unknown;
  "author_is_blocked"?: boolean;
  "comment_type"?: unknown;
  "awarders"?: Array<unknown>;
  "mod_reason_by"?: unknown;
  "banned_by"?: unknown;
  "author_flair_type"?: string;
  "total_awards_received"?: number;
  "subreddit"?: string;
  "author_flair_template_id"?: unknown;
  "likes"?: unknown;
  "replies"?: {
  "items"?: Array<{
  "url"?: string;
  "created_utc"?: number;
  "created_at_iso"?: string;
  "subreddit_id"?: string;
  "approved_at_utc"?: unknown;
  "author_is_blocked"?: boolean;
  "comment_type"?: unknown;
  "awarders"?: Array<unknown>;
  "mod_reason_by"?: unknown;
  "banned_by"?: unknown;
  "author_flair_type"?: string;
  "total_awards_received"?: number;
  "subreddit"?: string;
  "author_flair_template_id"?: unknown;
  "likes"?: unknown;
  "replies"?: {
  "items"?: Array<unknown>;
  "more"?: {
  "has_more"?: boolean;
  "next_cursor"?: unknown;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "user_reports"?: Array<unknown>;
  "saved"?: boolean;
  "id"?: string;
  "banned_at_utc"?: unknown;
  "mod_reason_title"?: unknown;
  "gilded"?: number;
  "archived"?: boolean;
  "collapsed_reason_code"?: unknown;
  "no_follow"?: boolean;
  "author"?: string;
  "can_mod_post"?: boolean;
  "send_replies"?: boolean;
  "parent_id"?: string;
  "score"?: number;
  "author_fullname"?: string;
  "removal_reason"?: unknown;
  "approved_by"?: unknown;
  "mod_note"?: unknown;
  "all_awardings"?: Array<unknown>;
  "body"?: string;
  "edited"?: boolean;
  "top_awarded_type"?: unknown;
  "downs"?: number;
  "author_flair_css_class"?: unknown;
  "name"?: string;
  "is_submitter"?: boolean;
  "collapsed"?: boolean;
  "author_flair_richtext"?: Array<unknown>;
  "author_patreon_flair"?: boolean;
  "body_html"?: string;
  "gildings"?: {
  [key: string]: unknown;
};
  "collapsed_reason"?: unknown;
  "distinguished"?: unknown;
  "associated_award"?: unknown;
  "stickied"?: boolean;
  "author_premium"?: boolean;
  "can_gild"?: boolean;
  "link_id"?: string;
  "unrepliable_reason"?: unknown;
  "author_flair_text_color"?: unknown;
  "score_hidden"?: boolean;
  "permalink"?: string;
  "subreddit_type"?: string;
  "locked"?: boolean;
  "report_reasons"?: unknown;
  "created"?: number;
  "author_flair_text"?: unknown;
  "treatment_tags"?: Array<unknown>;
  "subreddit_name_prefixed"?: string;
  "controversiality"?: number;
  "depth"?: number;
  "author_flair_background_color"?: unknown;
  "collapsed_because_crowd_control"?: unknown;
  "mod_reports"?: Array<unknown>;
  "num_reports"?: unknown;
  "ups"?: number;
  [key: string]: unknown;
}>;
  "more"?: {
  "has_more"?: boolean;
  "cursor"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "user_reports"?: Array<unknown>;
  "saved"?: boolean;
  "id"?: string;
  "banned_at_utc"?: unknown;
  "mod_reason_title"?: unknown;
  "gilded"?: number;
  "archived"?: boolean;
  "collapsed_reason_code"?: unknown;
  "no_follow"?: boolean;
  "author"?: string;
  "can_mod_post"?: boolean;
  "send_replies"?: boolean;
  "parent_id"?: string;
  "score"?: number;
  "author_fullname"?: string;
  "removal_reason"?: unknown;
  "approved_by"?: unknown;
  "mod_note"?: unknown;
  "all_awardings"?: Array<unknown>;
  "body"?: string;
  "edited"?: boolean;
  "top_awarded_type"?: unknown;
  "author_flair_css_class"?: unknown;
  "name"?: string;
  "is_submitter"?: boolean;
  "downs"?: number;
  "author_flair_richtext"?: Array<unknown>;
  "author_patreon_flair"?: boolean;
  "body_html"?: string;
  "gildings"?: {
  [key: string]: unknown;
};
  "collapsed_reason"?: unknown;
  "distinguished"?: unknown;
  "associated_award"?: unknown;
  "stickied"?: boolean;
  "author_premium"?: boolean;
  "can_gild"?: boolean;
  "link_id"?: string;
  "unrepliable_reason"?: unknown;
  "author_flair_text_color"?: unknown;
  "score_hidden"?: boolean;
  "permalink"?: string;
  "subreddit_type"?: string;
  "locked"?: boolean;
  "report_reasons"?: unknown;
  "created"?: number;
  "author_flair_text"?: unknown;
  "treatment_tags"?: Array<unknown>;
  "collapsed"?: boolean;
  "subreddit_name_prefixed"?: string;
  "controversiality"?: number;
  "depth"?: number;
  "author_flair_background_color"?: unknown;
  "collapsed_because_crowd_control"?: unknown;
  "mod_reports"?: Array<unknown>;
  "num_reports"?: unknown;
  "ups"?: number;
  [key: string]: unknown;
}) | ({
  "url"?: string;
  "created_utc"?: number;
  "created_at_iso"?: string;
  "subreddit_id"?: string;
  "approved_at_utc"?: unknown;
  "author_is_blocked"?: boolean;
  "comment_type"?: unknown;
  "awarders"?: Array<unknown>;
  "mod_reason_by"?: unknown;
  "banned_by"?: unknown;
  "author_flair_type"?: string;
  "total_awards_received"?: number;
  "subreddit"?: string;
  "author_flair_template_id"?: unknown;
  "likes"?: unknown;
  "replies"?: {
  "items"?: Array<unknown>;
  "more"?: {
  "has_more"?: boolean;
  "cursor"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "user_reports"?: Array<unknown>;
  "saved"?: boolean;
  "id"?: string;
  "banned_at_utc"?: unknown;
  "mod_reason_title"?: unknown;
  "gilded"?: number;
  "archived"?: boolean;
  "collapsed_reason_code"?: unknown;
  "no_follow"?: boolean;
  "author"?: string;
  "can_mod_post"?: boolean;
  "send_replies"?: boolean;
  "parent_id"?: string;
  "score"?: number;
  "author_fullname"?: string;
  "removal_reason"?: unknown;
  "approved_by"?: unknown;
  "mod_note"?: unknown;
  "all_awardings"?: Array<unknown>;
  "body"?: string;
  "edited"?: boolean;
  "top_awarded_type"?: unknown;
  "author_flair_css_class"?: unknown;
  "name"?: string;
  "is_submitter"?: boolean;
  "downs"?: number;
  "author_flair_richtext"?: Array<unknown>;
  "author_patreon_flair"?: boolean;
  "body_html"?: string;
  "gildings"?: {
  [key: string]: unknown;
};
  "collapsed_reason"?: unknown;
  "distinguished"?: unknown;
  "associated_award"?: unknown;
  "stickied"?: boolean;
  "author_premium"?: boolean;
  "can_gild"?: boolean;
  "link_id"?: string;
  "unrepliable_reason"?: unknown;
  "author_flair_text_color"?: unknown;
  "score_hidden"?: boolean;
  "permalink"?: string;
  "subreddit_type"?: string;
  "locked"?: boolean;
  "report_reasons"?: unknown;
  "created"?: number;
  "author_flair_text"?: unknown;
  "treatment_tags"?: Array<unknown>;
  "collapsed"?: boolean;
  "subreddit_name_prefixed"?: string;
  "controversiality"?: number;
  "depth"?: number;
  "author_flair_background_color"?: unknown;
  "collapsed_because_crowd_control"?: unknown;
  "mod_reports"?: Array<unknown>;
  "num_reports"?: unknown;
  "ups"?: number;
  [key: string]: unknown;
})>;
  "more"?: {
  "has_more"?: boolean;
  "cursor"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "ups"?: number;
  "downs"?: number;
  "score"?: number;
  [key: string]: unknown;
}>;
  "post"?: {
  "id"?: string;
  "author"?: string;
  "author_fullname"?: string;
  "subreddit"?: string;
  "title"?: string;
  "downs"?: number;
  "name"?: string;
  "upvote_ratio"?: number;
  "ups"?: number;
  "total_awards_received"?: number;
  "score"?: number;
  "created"?: number;
  "num_comments"?: number;
  "url"?: string;
  "subreddit_subscribers"?: number;
  "is_video"?: boolean;
  "created_utc"?: number;
  [key: string]: unknown;
};
  "more"?: {
  "has_more"?: boolean;
  "cursor"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
});

export type PostV1RedditPostCommentsParams = {
  "url": string;
  "cursor"?: string;
  "trim"?: boolean;
};

export type PostV1RedditPostCommentsResponse = ({
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "post"?: {
  "approved_at_utc"?: unknown;
  "subreddit"?: string;
  "selftext"?: string;
  "user_reports"?: Array<unknown>;
  "saved"?: boolean;
  "mod_reason_title"?: unknown;
  "gilded"?: number;
  "clicked"?: boolean;
  "title"?: string;
  "link_flair_richtext"?: Array<unknown>;
  "subreddit_name_prefixed"?: string;
  "hidden"?: boolean;
  "pwls"?: number;
  "link_flair_css_class"?: unknown;
  "downs"?: number;
  "top_awarded_type"?: unknown;
  "hide_score"?: boolean;
  "name"?: string;
  "quarantine"?: boolean;
  "link_flair_text_color"?: string;
  "upvote_ratio"?: number;
  "author_flair_background_color"?: unknown;
  "subreddit_type"?: string;
  "ups"?: number;
  "total_awards_received"?: number;
  "media_embed"?: {
  [key: string]: unknown;
};
  "author_flair_template_id"?: unknown;
  "is_original_content"?: boolean;
  "author_fullname"?: string;
  "secure_media"?: unknown;
  "is_reddit_media_domain"?: boolean;
  "is_meta"?: boolean;
  "category"?: unknown;
  "secure_media_embed"?: {
  [key: string]: unknown;
};
  "link_flair_text"?: unknown;
  "can_mod_post"?: boolean;
  "score"?: number;
  "approved_by"?: unknown;
  "is_created_from_ads_ui"?: boolean;
  "author_premium"?: boolean;
  "thumbnail"?: string;
  "edited"?: number;
  "author_flair_css_class"?: unknown;
  "author_flair_richtext"?: Array<unknown>;
  "gildings"?: {
  [key: string]: unknown;
};
  "content_categories"?: unknown;
  "is_self"?: boolean;
  "mod_note"?: unknown;
  "created"?: number;
  "link_flair_type"?: string;
  "wls"?: number;
  "removed_by_category"?: unknown;
  "banned_by"?: unknown;
  "author_flair_type"?: string;
  "domain"?: string;
  "allow_live_comments"?: boolean;
  "selftext_html"?: unknown;
  "likes"?: unknown;
  "suggested_sort"?: unknown;
  "banned_at_utc"?: unknown;
  "view_count"?: unknown;
  "archived"?: boolean;
  "no_follow"?: boolean;
  "is_crosspostable"?: boolean;
  "pinned"?: boolean;
  "over_18"?: boolean;
  "all_awardings"?: Array<unknown>;
  "awarders"?: Array<unknown>;
  "media_only"?: boolean;
  "can_gild"?: boolean;
  "spoiler"?: boolean;
  "locked"?: boolean;
  "author_flair_text"?: unknown;
  "treatment_tags"?: Array<unknown>;
  "visited"?: boolean;
  "removed_by"?: unknown;
  "num_reports"?: unknown;
  "distinguished"?: unknown;
  "subreddit_id"?: string;
  "author_is_blocked"?: boolean;
  "mod_reason_by"?: unknown;
  "removal_reason"?: unknown;
  "link_flair_background_color"?: string;
  "id"?: string;
  "is_robot_indexable"?: boolean;
  "num_duplicates"?: number;
  "report_reasons"?: unknown;
  "author"?: string;
  "discussion_type"?: unknown;
  "num_comments"?: number;
  "send_replies"?: boolean;
  "media"?: unknown;
  "contest_mode"?: boolean;
  "author_patreon_flair"?: boolean;
  "author_flair_text_color"?: unknown;
  "permalink"?: string;
  "stickied"?: boolean;
  "url"?: string;
  "subreddit_subscribers"?: number;
  "created_utc"?: number;
  "num_crossposts"?: number;
  "mod_reports"?: Array<unknown>;
  "is_video"?: boolean;
  [key: string]: unknown;
};
  "comments"?: Array<{
  "url"?: string;
  "created_utc"?: number;
  "created_at_iso"?: string;
  "subreddit_id"?: string;
  "approved_at_utc"?: unknown;
  "author_is_blocked"?: boolean;
  "comment_type"?: unknown;
  "awarders"?: Array<unknown>;
  "mod_reason_by"?: unknown;
  "banned_by"?: unknown;
  "author_flair_type"?: string;
  "total_awards_received"?: number;
  "subreddit"?: string;
  "author_flair_template_id"?: unknown;
  "likes"?: unknown;
  "replies"?: {
  "items"?: Array<{
  "url"?: string;
  "created_utc"?: number;
  "created_at_iso"?: string;
  "subreddit_id"?: string;
  "approved_at_utc"?: unknown;
  "author_is_blocked"?: boolean;
  "comment_type"?: unknown;
  "awarders"?: Array<unknown>;
  "mod_reason_by"?: unknown;
  "banned_by"?: unknown;
  "author_flair_type"?: string;
  "total_awards_received"?: number;
  "subreddit"?: string;
  "author_flair_template_id"?: unknown;
  "likes"?: unknown;
  "replies"?: {
  "items"?: Array<{
  "url"?: string;
  "created_utc"?: number;
  "created_at_iso"?: string;
  "total_awards_received"?: number;
  "approved_at_utc"?: unknown;
  "author_is_blocked"?: boolean;
  "comment_type"?: unknown;
  "awarders"?: Array<unknown>;
  "mod_reason_by"?: unknown;
  "banned_by"?: unknown;
  "ups"?: number;
  "removal_reason"?: unknown;
  "link_id"?: string;
  "author_flair_template_id"?: unknown;
  "likes"?: unknown;
  "replies"?: {
  "items"?: Array<{
  "url"?: string;
  "created_utc"?: number;
  "created_at_iso"?: string;
  "subreddit_id"?: string;
  "approved_at_utc"?: unknown;
  "author_is_blocked"?: boolean;
  "comment_type"?: unknown;
  "awarders"?: Array<unknown>;
  "mod_reason_by"?: unknown;
  "banned_by"?: unknown;
  "author_flair_type"?: string;
  "total_awards_received"?: number;
  "subreddit"?: string;
  "author_flair_template_id"?: unknown;
  "likes"?: unknown;
  "replies"?: {
  "items"?: Array<unknown>;
  "more"?: {
  "has_more"?: boolean;
  "next_cursor"?: unknown;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "user_reports"?: Array<unknown>;
  "saved"?: boolean;
  "id"?: string;
  "banned_at_utc"?: unknown;
  "mod_reason_title"?: unknown;
  "gilded"?: number;
  "archived"?: boolean;
  "collapsed_reason_code"?: unknown;
  "no_follow"?: boolean;
  "author"?: string;
  "can_mod_post"?: boolean;
  "send_replies"?: boolean;
  "parent_id"?: string;
  "score"?: number;
  "author_fullname"?: string;
  "removal_reason"?: unknown;
  "approved_by"?: unknown;
  "mod_note"?: unknown;
  "all_awardings"?: Array<unknown>;
  "collapsed"?: boolean;
  "body"?: string;
  "edited"?: boolean;
  "top_awarded_type"?: unknown;
  "author_flair_css_class"?: unknown;
  "name"?: string;
  "is_submitter"?: boolean;
  "downs"?: number;
  "author_flair_richtext"?: Array<unknown>;
  "author_patreon_flair"?: boolean;
  "body_html"?: string;
  "gildings"?: {
  [key: string]: unknown;
};
  "collapsed_reason"?: unknown;
  "distinguished"?: unknown;
  "associated_award"?: unknown;
  "stickied"?: boolean;
  "author_premium"?: boolean;
  "can_gild"?: boolean;
  "link_id"?: string;
  "unrepliable_reason"?: unknown;
  "author_flair_text_color"?: unknown;
  "score_hidden"?: boolean;
  "permalink"?: string;
  "subreddit_type"?: string;
  "locked"?: boolean;
  "report_reasons"?: unknown;
  "created"?: number;
  "author_flair_text"?: unknown;
  "treatment_tags"?: Array<unknown>;
  "subreddit_name_prefixed"?: string;
  "controversiality"?: number;
  "depth"?: number;
  "author_flair_background_color"?: unknown;
  "collapsed_because_crowd_control"?: unknown;
  "mod_reports"?: Array<unknown>;
  "num_reports"?: unknown;
  "ups"?: number;
  [key: string]: unknown;
}>;
  "more"?: {
  "has_more"?: boolean;
  "cursor"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "user_reports"?: Array<unknown>;
  "saved"?: boolean;
  "id"?: string;
  "banned_at_utc"?: unknown;
  "mod_reason_title"?: unknown;
  "gilded"?: number;
  "archived"?: boolean;
  "collapsed_reason_code"?: unknown;
  "no_follow"?: boolean;
  "author"?: string;
  "can_mod_post"?: boolean;
  "send_replies"?: boolean;
  "parent_id"?: string;
  "score"?: number;
  "approved_by"?: unknown;
  "report_reasons"?: unknown;
  "all_awardings"?: Array<unknown>;
  "subreddit_id"?: string;
  "body"?: string;
  "edited"?: boolean;
  "author_flair_css_class"?: unknown;
  "downs"?: number;
  "is_submitter"?: boolean;
  "body_html"?: string;
  "gildings"?: {
  [key: string]: unknown;
};
  "collapsed_reason"?: unknown;
  "associated_award"?: unknown;
  "stickied"?: boolean;
  "subreddit_type"?: string;
  "can_gild"?: boolean;
  "top_awarded_type"?: unknown;
  "unrepliable_reason"?: unknown;
  "author_flair_text_color"?: string;
  "score_hidden"?: boolean;
  "permalink"?: string;
  "num_reports"?: unknown;
  "locked"?: boolean;
  "name"?: string;
  "created"?: number;
  "subreddit"?: string;
  "author_flair_text"?: unknown;
  "treatment_tags"?: Array<unknown>;
  "collapsed"?: boolean;
  "subreddit_name_prefixed"?: string;
  "controversiality"?: number;
  "depth"?: number;
  "author_flair_background_color"?: string;
  "collapsed_because_crowd_control"?: unknown;
  "mod_reports"?: Array<unknown>;
  "mod_note"?: unknown;
  "distinguished"?: unknown;
  [key: string]: unknown;
}>;
  "more"?: {
  "has_more"?: boolean;
  "cursor"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "user_reports"?: Array<unknown>;
  "saved"?: boolean;
  "id"?: string;
  "banned_at_utc"?: unknown;
  "mod_reason_title"?: unknown;
  "gilded"?: number;
  "archived"?: boolean;
  "collapsed_reason_code"?: unknown;
  "no_follow"?: boolean;
  "author"?: string;
  "can_mod_post"?: boolean;
  "send_replies"?: boolean;
  "parent_id"?: string;
  "score"?: number;
  "author_fullname"?: string;
  "removal_reason"?: unknown;
  "approved_by"?: unknown;
  "mod_note"?: unknown;
  "all_awardings"?: Array<unknown>;
  "body"?: string;
  "edited"?: boolean;
  "top_awarded_type"?: unknown;
  "author_flair_css_class"?: unknown;
  "name"?: string;
  "is_submitter"?: boolean;
  "downs"?: number;
  "author_flair_richtext"?: Array<unknown>;
  "author_patreon_flair"?: boolean;
  "body_html"?: string;
  "gildings"?: {
  [key: string]: unknown;
};
  "collapsed_reason"?: unknown;
  "distinguished"?: unknown;
  "associated_award"?: unknown;
  "stickied"?: boolean;
  "author_premium"?: boolean;
  "can_gild"?: boolean;
  "link_id"?: string;
  "unrepliable_reason"?: unknown;
  "author_flair_text_color"?: unknown;
  "score_hidden"?: boolean;
  "permalink"?: string;
  "subreddit_type"?: string;
  "locked"?: boolean;
  "report_reasons"?: unknown;
  "created"?: number;
  "author_flair_text"?: unknown;
  "treatment_tags"?: Array<unknown>;
  "collapsed"?: boolean;
  "subreddit_name_prefixed"?: string;
  "controversiality"?: number;
  "depth"?: number;
  "author_flair_background_color"?: unknown;
  "collapsed_because_crowd_control"?: unknown;
  "mod_reports"?: Array<unknown>;
  "num_reports"?: unknown;
  "ups"?: number;
  [key: string]: unknown;
}>;
  "more"?: {
  "has_more"?: boolean;
  "cursor"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "user_reports"?: Array<unknown>;
  "saved"?: boolean;
  "id"?: string;
  "banned_at_utc"?: unknown;
  "mod_reason_title"?: unknown;
  "gilded"?: number;
  "archived"?: boolean;
  "collapsed_reason_code"?: unknown;
  "no_follow"?: boolean;
  "author"?: string;
  "can_mod_post"?: boolean;
  "send_replies"?: boolean;
  "parent_id"?: string;
  "score"?: number;
  "author_fullname"?: string;
  "approved_by"?: unknown;
  "mod_note"?: unknown;
  "all_awardings"?: Array<unknown>;
  "collapsed"?: boolean;
  "body"?: string;
  "edited"?: boolean;
  "top_awarded_type"?: unknown;
  "author_flair_css_class"?: unknown;
  "name"?: string;
  "is_submitter"?: boolean;
  "downs"?: number;
  "author_flair_richtext"?: Array<unknown>;
  "author_patreon_flair"?: boolean;
  "body_html"?: string;
  "removal_reason"?: unknown;
  "collapsed_reason"?: unknown;
  "distinguished"?: unknown;
  "associated_award"?: unknown;
  "stickied"?: boolean;
  "author_premium"?: boolean;
  "can_gild"?: boolean;
  "gildings"?: {
  [key: string]: unknown;
};
  "unrepliable_reason"?: unknown;
  "author_flair_text_color"?: unknown;
  "score_hidden"?: boolean;
  "permalink"?: string;
  "subreddit_type"?: string;
  "locked"?: boolean;
  "report_reasons"?: unknown;
  "created"?: number;
  "author_flair_text"?: unknown;
  "treatment_tags"?: Array<unknown>;
  "link_id"?: string;
  "subreddit_name_prefixed"?: string;
  "controversiality"?: number;
  "depth"?: number;
  "author_flair_background_color"?: unknown;
  "collapsed_because_crowd_control"?: unknown;
  "mod_reports"?: Array<unknown>;
  "num_reports"?: unknown;
  "ups"?: number;
  [key: string]: unknown;
}>;
  "more"?: {
  "has_more"?: boolean;
  "cursor"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
}) | ({
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "comments"?: Array<{
  "id"?: string;
  "author"?: string;
  "author_fullname"?: string;
  "body"?: string;
  "name"?: string;
  "created_utc"?: number;
  "created_at_iso"?: string;
  "parent_id"?: string;
  "url"?: string;
  "replies"?: {
  "items"?: Array<({
  "url"?: string;
  "created_utc"?: number;
  "created_at_iso"?: string;
  "subreddit_id"?: string;
  "approved_at_utc"?: unknown;
  "author_is_blocked"?: boolean;
  "comment_type"?: unknown;
  "awarders"?: Array<unknown>;
  "mod_reason_by"?: unknown;
  "banned_by"?: unknown;
  "author_flair_type"?: string;
  "total_awards_received"?: number;
  "subreddit"?: string;
  "author_flair_template_id"?: unknown;
  "likes"?: unknown;
  "replies"?: {
  "items"?: Array<unknown>;
  "more"?: {
  "has_more"?: boolean;
  "next_cursor"?: unknown;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "user_reports"?: Array<unknown>;
  "saved"?: boolean;
  "id"?: string;
  "banned_at_utc"?: unknown;
  "mod_reason_title"?: unknown;
  "gilded"?: number;
  "archived"?: boolean;
  "collapsed_reason_code"?: unknown;
  "no_follow"?: boolean;
  "author"?: string;
  "can_mod_post"?: boolean;
  "send_replies"?: boolean;
  "parent_id"?: string;
  "score"?: number;
  "author_fullname"?: string;
  "removal_reason"?: unknown;
  "approved_by"?: unknown;
  "mod_note"?: unknown;
  "all_awardings"?: Array<unknown>;
  "body"?: string;
  "edited"?: boolean;
  "top_awarded_type"?: unknown;
  "author_flair_css_class"?: unknown;
  "name"?: string;
  "is_submitter"?: boolean;
  "downs"?: number;
  "author_flair_richtext"?: Array<unknown>;
  "author_patreon_flair"?: boolean;
  "body_html"?: string;
  "gildings"?: {
  [key: string]: unknown;
};
  "collapsed_reason"?: unknown;
  "distinguished"?: unknown;
  "associated_award"?: unknown;
  "stickied"?: boolean;
  "author_premium"?: boolean;
  "can_gild"?: boolean;
  "link_id"?: string;
  "unrepliable_reason"?: unknown;
  "author_flair_text_color"?: unknown;
  "score_hidden"?: boolean;
  "permalink"?: string;
  "subreddit_type"?: string;
  "locked"?: boolean;
  "report_reasons"?: unknown;
  "created"?: number;
  "author_flair_text"?: unknown;
  "treatment_tags"?: Array<unknown>;
  "collapsed"?: boolean;
  "subreddit_name_prefixed"?: string;
  "controversiality"?: number;
  "depth"?: number;
  "author_flair_background_color"?: unknown;
  "collapsed_because_crowd_control"?: unknown;
  "mod_reports"?: Array<unknown>;
  "num_reports"?: unknown;
  "ups"?: number;
  [key: string]: unknown;
}) | ({
  "url"?: string;
  "created_utc"?: number;
  "created_at_iso"?: string;
  "subreddit_id"?: string;
  "approved_at_utc"?: unknown;
  "author_is_blocked"?: boolean;
  "comment_type"?: unknown;
  "awarders"?: Array<unknown>;
  "mod_reason_by"?: unknown;
  "banned_by"?: unknown;
  "author_flair_type"?: string;
  "total_awards_received"?: number;
  "subreddit"?: string;
  "author_flair_template_id"?: unknown;
  "likes"?: unknown;
  "replies"?: {
  "items"?: Array<{
  "url"?: string;
  "created_utc"?: number;
  "created_at_iso"?: string;
  "subreddit_id"?: string;
  "approved_at_utc"?: unknown;
  "author_is_blocked"?: boolean;
  "comment_type"?: unknown;
  "awarders"?: Array<unknown>;
  "mod_reason_by"?: unknown;
  "banned_by"?: unknown;
  "author_flair_type"?: string;
  "total_awards_received"?: number;
  "subreddit"?: string;
  "author_flair_template_id"?: unknown;
  "likes"?: unknown;
  "replies"?: {
  "items"?: Array<unknown>;
  "more"?: {
  "has_more"?: boolean;
  "next_cursor"?: unknown;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "user_reports"?: Array<unknown>;
  "saved"?: boolean;
  "id"?: string;
  "banned_at_utc"?: unknown;
  "mod_reason_title"?: unknown;
  "gilded"?: number;
  "archived"?: boolean;
  "collapsed_reason_code"?: unknown;
  "no_follow"?: boolean;
  "author"?: string;
  "can_mod_post"?: boolean;
  "send_replies"?: boolean;
  "parent_id"?: string;
  "score"?: number;
  "author_fullname"?: string;
  "removal_reason"?: unknown;
  "approved_by"?: unknown;
  "mod_note"?: unknown;
  "all_awardings"?: Array<unknown>;
  "body"?: string;
  "edited"?: boolean;
  "top_awarded_type"?: unknown;
  "downs"?: number;
  "author_flair_css_class"?: unknown;
  "name"?: string;
  "is_submitter"?: boolean;
  "collapsed"?: boolean;
  "author_flair_richtext"?: Array<unknown>;
  "author_patreon_flair"?: boolean;
  "body_html"?: string;
  "gildings"?: {
  [key: string]: unknown;
};
  "collapsed_reason"?: unknown;
  "distinguished"?: unknown;
  "associated_award"?: unknown;
  "stickied"?: boolean;
  "author_premium"?: boolean;
  "can_gild"?: boolean;
  "link_id"?: string;
  "unrepliable_reason"?: unknown;
  "author_flair_text_color"?: unknown;
  "score_hidden"?: boolean;
  "permalink"?: string;
  "subreddit_type"?: string;
  "locked"?: boolean;
  "report_reasons"?: unknown;
  "created"?: number;
  "author_flair_text"?: unknown;
  "treatment_tags"?: Array<unknown>;
  "subreddit_name_prefixed"?: string;
  "controversiality"?: number;
  "depth"?: number;
  "author_flair_background_color"?: unknown;
  "collapsed_because_crowd_control"?: unknown;
  "mod_reports"?: Array<unknown>;
  "num_reports"?: unknown;
  "ups"?: number;
  [key: string]: unknown;
}>;
  "more"?: {
  "has_more"?: boolean;
  "next_cursor"?: unknown;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "user_reports"?: Array<unknown>;
  "saved"?: boolean;
  "id"?: string;
  "banned_at_utc"?: unknown;
  "mod_reason_title"?: unknown;
  "gilded"?: number;
  "archived"?: boolean;
  "collapsed_reason_code"?: unknown;
  "no_follow"?: boolean;
  "author"?: string;
  "can_mod_post"?: boolean;
  "send_replies"?: boolean;
  "parent_id"?: string;
  "score"?: number;
  "author_fullname"?: string;
  "removal_reason"?: unknown;
  "approved_by"?: unknown;
  "mod_note"?: unknown;
  "all_awardings"?: Array<unknown>;
  "body"?: string;
  "edited"?: boolean;
  "top_awarded_type"?: unknown;
  "author_flair_css_class"?: unknown;
  "name"?: string;
  "is_submitter"?: boolean;
  "downs"?: number;
  "author_flair_richtext"?: Array<unknown>;
  "author_patreon_flair"?: boolean;
  "body_html"?: string;
  "gildings"?: {
  [key: string]: unknown;
};
  "collapsed_reason"?: unknown;
  "distinguished"?: unknown;
  "associated_award"?: unknown;
  "stickied"?: boolean;
  "author_premium"?: boolean;
  "can_gild"?: boolean;
  "link_id"?: string;
  "unrepliable_reason"?: unknown;
  "author_flair_text_color"?: unknown;
  "score_hidden"?: boolean;
  "permalink"?: string;
  "subreddit_type"?: string;
  "locked"?: boolean;
  "report_reasons"?: unknown;
  "created"?: number;
  "author_flair_text"?: unknown;
  "treatment_tags"?: Array<unknown>;
  "collapsed"?: boolean;
  "subreddit_name_prefixed"?: string;
  "controversiality"?: number;
  "depth"?: number;
  "author_flair_background_color"?: unknown;
  "collapsed_because_crowd_control"?: unknown;
  "mod_reports"?: Array<unknown>;
  "num_reports"?: unknown;
  "ups"?: number;
  [key: string]: unknown;
}) | ({
  "url"?: string;
  "created_utc"?: number;
  "created_at_iso"?: string;
  "subreddit_id"?: string;
  "approved_at_utc"?: unknown;
  "author_is_blocked"?: boolean;
  "comment_type"?: unknown;
  "awarders"?: Array<unknown>;
  "mod_reason_by"?: unknown;
  "banned_by"?: unknown;
  "author_flair_type"?: string;
  "total_awards_received"?: number;
  "subreddit"?: string;
  "author_flair_template_id"?: unknown;
  "likes"?: unknown;
  "replies"?: {
  "items"?: Array<{
  "url"?: string;
  "created_utc"?: number;
  "created_at_iso"?: string;
  "subreddit_id"?: string;
  "approved_at_utc"?: unknown;
  "author_is_blocked"?: boolean;
  "comment_type"?: unknown;
  "awarders"?: Array<unknown>;
  "mod_reason_by"?: unknown;
  "banned_by"?: unknown;
  "author_flair_type"?: string;
  "total_awards_received"?: number;
  "subreddit"?: string;
  "author_flair_template_id"?: unknown;
  "likes"?: unknown;
  "replies"?: {
  "items"?: Array<unknown>;
  "more"?: {
  "has_more"?: boolean;
  "next_cursor"?: unknown;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "user_reports"?: Array<unknown>;
  "saved"?: boolean;
  "id"?: string;
  "banned_at_utc"?: unknown;
  "mod_reason_title"?: unknown;
  "gilded"?: number;
  "archived"?: boolean;
  "collapsed_reason_code"?: unknown;
  "no_follow"?: boolean;
  "author"?: string;
  "can_mod_post"?: boolean;
  "send_replies"?: boolean;
  "parent_id"?: string;
  "score"?: number;
  "author_fullname"?: string;
  "removal_reason"?: unknown;
  "approved_by"?: unknown;
  "mod_note"?: unknown;
  "all_awardings"?: Array<unknown>;
  "body"?: string;
  "edited"?: boolean;
  "top_awarded_type"?: unknown;
  "downs"?: number;
  "author_flair_css_class"?: unknown;
  "name"?: string;
  "is_submitter"?: boolean;
  "collapsed"?: boolean;
  "author_flair_richtext"?: Array<unknown>;
  "author_patreon_flair"?: boolean;
  "body_html"?: string;
  "gildings"?: {
  [key: string]: unknown;
};
  "collapsed_reason"?: unknown;
  "distinguished"?: unknown;
  "associated_award"?: unknown;
  "stickied"?: boolean;
  "author_premium"?: boolean;
  "can_gild"?: boolean;
  "link_id"?: string;
  "unrepliable_reason"?: unknown;
  "author_flair_text_color"?: unknown;
  "score_hidden"?: boolean;
  "permalink"?: string;
  "subreddit_type"?: string;
  "locked"?: boolean;
  "report_reasons"?: unknown;
  "created"?: number;
  "author_flair_text"?: unknown;
  "treatment_tags"?: Array<unknown>;
  "subreddit_name_prefixed"?: string;
  "controversiality"?: number;
  "depth"?: number;
  "author_flair_background_color"?: unknown;
  "collapsed_because_crowd_control"?: unknown;
  "mod_reports"?: Array<unknown>;
  "num_reports"?: unknown;
  "ups"?: number;
  [key: string]: unknown;
}>;
  "more"?: {
  "has_more"?: boolean;
  "cursor"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "user_reports"?: Array<unknown>;
  "saved"?: boolean;
  "id"?: string;
  "banned_at_utc"?: unknown;
  "mod_reason_title"?: unknown;
  "gilded"?: number;
  "archived"?: boolean;
  "collapsed_reason_code"?: unknown;
  "no_follow"?: boolean;
  "author"?: string;
  "can_mod_post"?: boolean;
  "send_replies"?: boolean;
  "parent_id"?: string;
  "score"?: number;
  "author_fullname"?: string;
  "removal_reason"?: unknown;
  "approved_by"?: unknown;
  "mod_note"?: unknown;
  "all_awardings"?: Array<unknown>;
  "body"?: string;
  "edited"?: boolean;
  "top_awarded_type"?: unknown;
  "author_flair_css_class"?: unknown;
  "name"?: string;
  "is_submitter"?: boolean;
  "downs"?: number;
  "author_flair_richtext"?: Array<unknown>;
  "author_patreon_flair"?: boolean;
  "body_html"?: string;
  "gildings"?: {
  [key: string]: unknown;
};
  "collapsed_reason"?: unknown;
  "distinguished"?: unknown;
  "associated_award"?: unknown;
  "stickied"?: boolean;
  "author_premium"?: boolean;
  "can_gild"?: boolean;
  "link_id"?: string;
  "unrepliable_reason"?: unknown;
  "author_flair_text_color"?: unknown;
  "score_hidden"?: boolean;
  "permalink"?: string;
  "subreddit_type"?: string;
  "locked"?: boolean;
  "report_reasons"?: unknown;
  "created"?: number;
  "author_flair_text"?: unknown;
  "treatment_tags"?: Array<unknown>;
  "collapsed"?: boolean;
  "subreddit_name_prefixed"?: string;
  "controversiality"?: number;
  "depth"?: number;
  "author_flair_background_color"?: unknown;
  "collapsed_because_crowd_control"?: unknown;
  "mod_reports"?: Array<unknown>;
  "num_reports"?: unknown;
  "ups"?: number;
  [key: string]: unknown;
}) | ({
  "url"?: string;
  "created_utc"?: number;
  "created_at_iso"?: string;
  "subreddit_id"?: string;
  "approved_at_utc"?: unknown;
  "author_is_blocked"?: boolean;
  "comment_type"?: unknown;
  "awarders"?: Array<unknown>;
  "mod_reason_by"?: unknown;
  "banned_by"?: unknown;
  "author_flair_type"?: string;
  "total_awards_received"?: number;
  "subreddit"?: string;
  "author_flair_template_id"?: unknown;
  "likes"?: unknown;
  "replies"?: {
  "items"?: Array<unknown>;
  "more"?: {
  "has_more"?: boolean;
  "cursor"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "user_reports"?: Array<unknown>;
  "saved"?: boolean;
  "id"?: string;
  "banned_at_utc"?: unknown;
  "mod_reason_title"?: unknown;
  "gilded"?: number;
  "archived"?: boolean;
  "collapsed_reason_code"?: unknown;
  "no_follow"?: boolean;
  "author"?: string;
  "can_mod_post"?: boolean;
  "send_replies"?: boolean;
  "parent_id"?: string;
  "score"?: number;
  "author_fullname"?: string;
  "removal_reason"?: unknown;
  "approved_by"?: unknown;
  "mod_note"?: unknown;
  "all_awardings"?: Array<unknown>;
  "body"?: string;
  "edited"?: boolean;
  "top_awarded_type"?: unknown;
  "author_flair_css_class"?: unknown;
  "name"?: string;
  "is_submitter"?: boolean;
  "downs"?: number;
  "author_flair_richtext"?: Array<unknown>;
  "author_patreon_flair"?: boolean;
  "body_html"?: string;
  "gildings"?: {
  [key: string]: unknown;
};
  "collapsed_reason"?: unknown;
  "distinguished"?: unknown;
  "associated_award"?: unknown;
  "stickied"?: boolean;
  "author_premium"?: boolean;
  "can_gild"?: boolean;
  "link_id"?: string;
  "unrepliable_reason"?: unknown;
  "author_flair_text_color"?: unknown;
  "score_hidden"?: boolean;
  "permalink"?: string;
  "subreddit_type"?: string;
  "locked"?: boolean;
  "report_reasons"?: unknown;
  "created"?: number;
  "author_flair_text"?: unknown;
  "treatment_tags"?: Array<unknown>;
  "collapsed"?: boolean;
  "subreddit_name_prefixed"?: string;
  "controversiality"?: number;
  "depth"?: number;
  "author_flair_background_color"?: unknown;
  "collapsed_because_crowd_control"?: unknown;
  "mod_reports"?: Array<unknown>;
  "num_reports"?: unknown;
  "ups"?: number;
  [key: string]: unknown;
})>;
  "more"?: {
  "has_more"?: boolean;
  "cursor"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "ups"?: number;
  "downs"?: number;
  "score"?: number;
  [key: string]: unknown;
}>;
  "post"?: {
  "id"?: string;
  "author"?: string;
  "author_fullname"?: string;
  "subreddit"?: string;
  "title"?: string;
  "downs"?: number;
  "name"?: string;
  "upvote_ratio"?: number;
  "ups"?: number;
  "total_awards_received"?: number;
  "score"?: number;
  "created"?: number;
  "num_comments"?: number;
  "url"?: string;
  "subreddit_subscribers"?: number;
  "is_video"?: boolean;
  "created_utc"?: number;
  [key: string]: unknown;
};
  "more"?: {
  "has_more"?: boolean;
  "cursor"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
});

export type GetV1RedditPostTranscriptParams = {
  "url": string;
  "language"?: string;
  "cache_max_age"?: "1d" | "3d" | "7d" | "14d" | "30d";
};

export type GetV1RedditPostTranscriptResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "url"?: string;
  "post_id"?: string;
  "video_id"?: string;
  "caption_url"?: string;
  "language"?: string;
  "raw_vtt"?: string;
  "transcript"?: string;
  "transcriptNotAvailable"?: boolean;
  [key: string]: unknown;
};

export type GetV1RedditSearchParams = {
  "query": string;
  "filter"?: "posts" | "comments";
  "sort"?: "relevance" | "new" | "top" | "comment_count";
  "timeframe"?: "all" | "day" | "week" | "month" | "year";
  "after"?: string;
  "trim"?: boolean;
};

export type GetV1RedditSearchResponse = ({
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "posts"?: Array<{
  "approved_at_utc"?: unknown;
  "subreddit"?: string;
  "selftext"?: string;
  "author_fullname"?: string;
  "saved"?: boolean;
  "mod_reason_title"?: unknown;
  "gilded"?: number;
  "clicked"?: boolean;
  "title"?: string;
  "link_flair_richtext"?: Array<unknown>;
  "subreddit_name_prefixed"?: string;
  "hidden"?: boolean;
  "pwls"?: number;
  "link_flair_css_class"?: unknown;
  "downs"?: number;
  "thumbnail_height"?: unknown;
  "top_awarded_type"?: unknown;
  "hide_score"?: boolean;
  "name"?: string;
  "quarantine"?: boolean;
  "link_flair_text_color"?: string;
  "upvote_ratio"?: number;
  "author_flair_background_color"?: unknown;
  "subreddit_type"?: string;
  "ups"?: number;
  "total_awards_received"?: number;
  "media_embed"?: {
  [key: string]: unknown;
};
  "thumbnail_width"?: unknown;
  "author_flair_template_id"?: unknown;
  "is_original_content"?: boolean;
  "user_reports"?: Array<unknown>;
  "secure_media"?: unknown;
  "is_reddit_media_domain"?: boolean;
  "is_meta"?: boolean;
  "category"?: unknown;
  "secure_media_embed"?: {
  [key: string]: unknown;
};
  "link_flair_text"?: unknown;
  "can_mod_post"?: boolean;
  "score"?: number;
  "approved_by"?: unknown;
  "is_created_from_ads_ui"?: boolean;
  "author_premium"?: boolean;
  "thumbnail"?: string;
  "edited"?: number;
  "author_flair_css_class"?: unknown;
  "author_flair_richtext"?: Array<unknown>;
  "gildings"?: {
  [key: string]: unknown;
};
  "content_categories"?: unknown;
  "is_self"?: boolean;
  "mod_note"?: unknown;
  "created"?: number;
  "link_flair_type"?: string;
  "wls"?: number;
  "removed_by_category"?: unknown;
  "banned_by"?: unknown;
  "author_flair_type"?: string;
  "domain"?: string;
  "allow_live_comments"?: boolean;
  "selftext_html"?: string;
  "likes"?: unknown;
  "suggested_sort"?: unknown;
  "banned_at_utc"?: unknown;
  "view_count"?: unknown;
  "archived"?: boolean;
  "no_follow"?: boolean;
  "is_crosspostable"?: boolean;
  "pinned"?: boolean;
  "over_18"?: boolean;
  "all_awardings"?: Array<unknown>;
  "awarders"?: Array<unknown>;
  "media_only"?: boolean;
  "can_gild"?: boolean;
  "spoiler"?: boolean;
  "locked"?: boolean;
  "author_flair_text"?: unknown;
  "treatment_tags"?: Array<unknown>;
  "visited"?: boolean;
  "removed_by"?: unknown;
  "num_reports"?: unknown;
  "distinguished"?: unknown;
  "subreddit_id"?: string;
  "author_is_blocked"?: boolean;
  "mod_reason_by"?: unknown;
  "removal_reason"?: unknown;
  "link_flair_background_color"?: string;
  "id"?: string;
  "is_robot_indexable"?: boolean;
  "report_reasons"?: unknown;
  "author"?: string;
  "discussion_type"?: unknown;
  "num_comments"?: number;
  "send_replies"?: boolean;
  "contest_mode"?: boolean;
  "mod_reports"?: Array<unknown>;
  "author_patreon_flair"?: boolean;
  "author_flair_text_color"?: unknown;
  "permalink"?: string;
  "stickied"?: boolean;
  "url"?: string;
  "subreddit_subscribers"?: number;
  "created_utc"?: number;
  "num_crossposts"?: number;
  "media"?: unknown;
  "is_video"?: boolean;
  "created_at_iso"?: string;
  [key: string]: unknown;
}>;
  "after"?: string;
  [key: string]: unknown;
}) | ({
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "posts"?: Array<{
  "id"?: string;
  "author"?: string;
  "author_fullname"?: string;
  "subreddit"?: string;
  "title"?: string;
  "downs"?: number;
  "name"?: string;
  "upvote_ratio"?: number;
  "ups"?: number;
  "total_awards_received"?: number;
  "score"?: number;
  "created"?: number;
  "num_comments"?: number;
  "url"?: string;
  "subreddit_subscribers"?: number;
  "is_video"?: boolean;
  "created_utc"?: number;
  [key: string]: unknown;
}>;
  "after"?: string;
  [key: string]: unknown;
});

export type GetV1TruthsocialProfileParams = {
  "handle": string;
};

export type GetV1TruthsocialProfileResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "id"?: string;
  "username"?: string;
  "acct"?: string;
  "display_name"?: string;
  "locked"?: boolean;
  "bot"?: boolean;
  "discoverable"?: unknown;
  "group"?: boolean;
  "created_at"?: string;
  "note"?: string;
  "url"?: string;
  "avatar"?: string;
  "avatar_static"?: string;
  "header"?: string;
  "header_static"?: string;
  "followers_count"?: number;
  "following_count"?: number;
  "statuses_count"?: number;
  "last_status_at"?: string;
  "verified"?: boolean;
  "location"?: string;
  "website"?: string;
  "accepting_messages"?: boolean;
  "chats_onboarded"?: boolean;
  "feeds_onboarded"?: boolean;
  "tv_onboarded"?: boolean;
  "bookmarks_onboarded"?: boolean;
  "show_nonmember_group_statuses"?: boolean;
  "pleroma"?: {
  "accepts_chat_messages"?: boolean;
  [key: string]: unknown;
};
  "tv_account"?: boolean;
  "receive_only_follow_mentions"?: boolean;
  "emojis"?: Array<unknown>;
  "fields"?: Array<unknown>;
  [key: string]: unknown;
};

export type GetV1TruthsocialUserPostsParams = {
  "handle"?: string;
  "user_id"?: string;
  "next_max_id"?: string;
  "trim"?: boolean;
};

export type GetV1TruthsocialUserPostsResponse = ({
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "posts"?: Array<{
  "text"?: string;
  "id"?: string;
  "created_at"?: string;
  "in_reply_to_id"?: unknown;
  "quote_id"?: unknown;
  "in_reply_to_account_id"?: unknown;
  "sensitive"?: boolean;
  "spoiler_text"?: string;
  "visibility"?: string;
  "language"?: unknown;
  "uri"?: string;
  "url"?: string;
  "content"?: string;
  "account"?: {
  "id"?: string;
  "username"?: string;
  "acct"?: string;
  "display_name"?: string;
  "locked"?: boolean;
  "bot"?: boolean;
  "discoverable"?: boolean;
  "group"?: boolean;
  "created_at"?: string;
  "note"?: string;
  "url"?: string;
  "avatar"?: string;
  "avatar_static"?: string;
  "header"?: string;
  "header_static"?: string;
  "followers_count"?: number;
  "following_count"?: number;
  "statuses_count"?: number;
  "last_status_at"?: string;
  "verified"?: boolean;
  "location"?: string;
  "website"?: string;
  "unauth_visibility"?: boolean;
  "chats_onboarded"?: boolean;
  "feeds_onboarded"?: boolean;
  "accepting_messages"?: boolean;
  "show_nonmember_group_statuses"?: unknown;
  "emojis"?: Array<unknown>;
  "fields"?: Array<unknown>;
  "tv_onboarded"?: boolean;
  "tv_account"?: boolean;
  [key: string]: unknown;
};
  "media_attachments"?: Array<unknown>;
  "mentions"?: Array<unknown>;
  "tags"?: Array<unknown>;
  "card"?: {
  "id"?: unknown;
  "url"?: string;
  "title"?: string;
  "description"?: string;
  "type"?: string;
  "author_name"?: string;
  "author_url"?: string;
  "provider_name"?: string;
  "provider_url"?: string;
  "html"?: string;
  "width"?: number;
  "height"?: number;
  "image"?: string;
  "embed_url"?: string;
  "blurhash"?: string;
  "links"?: unknown;
  "group"?: unknown;
  [key: string]: unknown;
};
  "group"?: unknown;
  "quote"?: unknown;
  "in_reply_to"?: unknown;
  "reblog"?: unknown;
  "sponsored"?: boolean;
  "replies_count"?: number;
  "reblogs_count"?: number;
  "favourites_count"?: number;
  "favourited"?: boolean;
  "reblogged"?: boolean;
  "muted"?: boolean;
  "pinned"?: boolean;
  "bookmarked"?: boolean;
  "poll"?: unknown;
  "emojis"?: Array<unknown>;
  [key: string]: unknown;
}>;
  "next_max_id"?: string;
  [key: string]: unknown;
}) | ({
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "posts"?: Array<({
  "id"?: string;
  "text"?: string;
  "created_at"?: string;
  "language"?: unknown;
  "url"?: string;
  "replies_count"?: number;
  "reblogs_count"?: number;
  "favourites_count"?: number;
  "upvotes_count"?: number;
  "downvotes_count"?: number;
  "media_attachments"?: Array<{
  "id"?: string;
  "type"?: string;
  "url"?: string;
  "preview_url"?: string;
  "external_video_id"?: string;
  "remote_url"?: unknown;
  "preview_remote_url"?: unknown;
  "text_url"?: unknown;
  "meta"?: {
  "colors"?: {
  "accent"?: string;
  "background"?: string;
  "foreground"?: string;
  [key: string]: unknown;
};
  "original"?: {
  "bitrate"?: number;
  "duration"?: number;
  "frame_rate"?: string;
  "height"?: number;
  "width"?: number;
  [key: string]: unknown;
};
  "small"?: {
  "aspect"?: number;
  "height"?: number;
  "size"?: string;
  "width"?: number;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "description"?: unknown;
  "blurhash"?: string;
  "processing"?: string;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
}) | ({
  "id"?: string;
  "text"?: string;
  "created_at"?: string;
  "language"?: string;
  "url"?: string;
  "replies_count"?: number;
  "reblogs_count"?: number;
  "favourites_count"?: number;
  "upvotes_count"?: number;
  "downvotes_count"?: number;
  "media_attachments"?: Array<unknown>;
  [key: string]: unknown;
}) | ({
  "id"?: string;
  "text"?: string;
  "created_at"?: string;
  "language"?: unknown;
  "url"?: string;
  "replies_count"?: number;
  "reblogs_count"?: number;
  "favourites_count"?: number;
  "upvotes_count"?: number;
  "downvotes_count"?: number;
  "media_attachments"?: Array<unknown>;
  [key: string]: unknown;
}) | ({
  "id"?: string;
  "text"?: string;
  "created_at"?: string;
  "language"?: string;
  "url"?: string;
  "replies_count"?: number;
  "reblogs_count"?: number;
  "favourites_count"?: number;
  "upvotes_count"?: number;
  "downvotes_count"?: number;
  "media_attachments"?: Array<{
  "id"?: string;
  "type"?: string;
  "url"?: string;
  "preview_url"?: string;
  "external_video_id"?: unknown;
  "remote_url"?: unknown;
  "preview_remote_url"?: unknown;
  "text_url"?: unknown;
  "meta"?: {
  "original"?: {
  "aspect"?: number;
  "height"?: number;
  "size"?: string;
  "width"?: number;
  [key: string]: unknown;
};
  "small"?: {
  "aspect"?: number;
  "height"?: number;
  "size"?: string;
  "width"?: number;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "description"?: unknown;
  "blurhash"?: string;
  "processing"?: string;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
}) | ({
  "id"?: string;
  "text"?: string;
  "created_at"?: string;
  "language"?: string;
  "url"?: string;
  "replies_count"?: number;
  "reblogs_count"?: number;
  "favourites_count"?: number;
  "upvotes_count"?: number;
  "downvotes_count"?: number;
  "media_attachments"?: Array<{
  "id"?: string;
  "type"?: string;
  "url"?: string;
  "preview_url"?: string;
  "external_video_id"?: string;
  "remote_url"?: unknown;
  "preview_remote_url"?: unknown;
  "text_url"?: unknown;
  "meta"?: {
  "colors"?: {
  "accent"?: string;
  "background"?: string;
  "foreground"?: string;
  [key: string]: unknown;
};
  "original"?: {
  "bitrate"?: number;
  "duration"?: number;
  "frame_rate"?: string;
  "height"?: number;
  "width"?: number;
  [key: string]: unknown;
};
  "small"?: {
  "aspect"?: number;
  "height"?: number;
  "size"?: string;
  "width"?: number;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "description"?: unknown;
  "blurhash"?: string;
  "processing"?: string;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
}) | ({
  "id"?: string;
  "text"?: string;
  "created_at"?: string;
  "language"?: unknown;
  "url"?: string;
  "replies_count"?: number;
  "reblogs_count"?: number;
  "favourites_count"?: number;
  "upvotes_count"?: number;
  "downvotes_count"?: number;
  "media_attachments"?: Array<{
  "id"?: string;
  "type"?: string;
  "url"?: string;
  "preview_url"?: string;
  "external_video_id"?: unknown;
  "remote_url"?: unknown;
  "preview_remote_url"?: unknown;
  "text_url"?: unknown;
  "meta"?: {
  "original"?: {
  "aspect"?: number;
  "height"?: number;
  "size"?: string;
  "width"?: number;
  [key: string]: unknown;
};
  "small"?: {
  "aspect"?: number;
  "height"?: number;
  "size"?: string;
  "width"?: number;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "description"?: unknown;
  "blurhash"?: string;
  "processing"?: string;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
})>;
  "next_max_id"?: string;
  [key: string]: unknown;
});

export type GetV1TruthsocialPostParams = {
  "url": string;
  "download_media"?: boolean;
};

export type GetV1TruthsocialPostResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "text"?: string;
  "id"?: string;
  "created_at"?: string;
  "in_reply_to_id"?: unknown;
  "quote_id"?: unknown;
  "in_reply_to_account_id"?: unknown;
  "sensitive"?: boolean;
  "spoiler_text"?: string;
  "visibility"?: string;
  "language"?: string;
  "uri"?: string;
  "url"?: string;
  "content"?: string;
  "account"?: {
  "id"?: string;
  "username"?: string;
  "acct"?: string;
  "display_name"?: string;
  "locked"?: boolean;
  "bot"?: boolean;
  "discoverable"?: boolean;
  "group"?: boolean;
  "created_at"?: string;
  "note"?: string;
  "url"?: string;
  "avatar"?: string;
  "avatar_static"?: string;
  "header"?: string;
  "header_static"?: string;
  "followers_count"?: number;
  "following_count"?: number;
  "statuses_count"?: number;
  "last_status_at"?: string;
  "verified"?: boolean;
  "location"?: string;
  "website"?: string;
  "unauth_visibility"?: boolean;
  "chats_onboarded"?: boolean;
  "feeds_onboarded"?: boolean;
  "accepting_messages"?: boolean;
  "show_nonmember_group_statuses"?: unknown;
  "emojis"?: Array<unknown>;
  "fields"?: Array<unknown>;
  "tv_onboarded"?: boolean;
  "tv_account"?: boolean;
  [key: string]: unknown;
};
  "media_attachments"?: Array<unknown>;
  "mentions"?: Array<unknown>;
  "tags"?: Array<unknown>;
  "card"?: unknown;
  "group"?: unknown;
  "quote"?: unknown;
  "in_reply_to"?: unknown;
  "reblog"?: unknown;
  "sponsored"?: boolean;
  "replies_count"?: number;
  "reblogs_count"?: number;
  "favourites_count"?: number;
  "favourited"?: boolean;
  "reblogged"?: boolean;
  "muted"?: boolean;
  "pinned"?: boolean;
  "bookmarked"?: boolean;
  "poll"?: unknown;
  "emojis"?: Array<unknown>;
  [key: string]: unknown;
};

export type GetV1ThreadsProfileParams = {
  "handle": string;
  "cache_max_age"?: "1d" | "3d" | "7d" | "14d" | "30d";
};

export type GetV1ThreadsProfileResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "pk"?: string;
  "text_post_app_is_private"?: boolean;
  "has_onboarded_to_text_post_app"?: boolean;
  "friendship_status"?: unknown;
  "profile_pic_url"?: string;
  "username"?: string;
  "text_post_app_remove_mention_entrypoint"?: unknown;
  "show_text_post_app_replies_tab"?: boolean;
  "text_app_custom_feeds"?: unknown;
  "gating"?: unknown;
  "follower_count"?: number;
  "profile_context_facepile_users"?: unknown;
  "hd_profile_pic_versions"?: Array<{
  "height"?: number;
  "url"?: string;
  "width"?: number;
  [key: string]: unknown;
}>;
  "is_verified"?: boolean;
  "biography"?: string;
  "text_app_biography"?: {
  "text_fragments"?: {
  "fragments"?: Array<{
  "fragment_type"?: string;
  "link_fragment"?: unknown;
  "mention_fragment"?: unknown;
  "plaintext"?: string;
  "tag_fragment"?: unknown;
  "linkified_web_url"?: unknown;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "full_name"?: string;
  "bio_links"?: Array<{
  "url"?: string;
  "is_verified"?: boolean;
  "link_id"?: string;
  [key: string]: unknown;
}>;
  "transparency_label"?: unknown;
  "is_threads_only_user"?: boolean;
  "show_text_post_app_badge"?: boolean;
  "id"?: string;
  [key: string]: unknown;
};

export type GetV1ThreadsUserPostsParams = {
  "handle": string;
  "trim"?: boolean;
};

export type GetV1ThreadsUserPostsResponse = ({
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "posts"?: Array<{
  "id"?: string;
  "pk"?: string;
  "user"?: {
  "friendship_status"?: unknown;
  "pk"?: string;
  "profile_pic_url"?: string;
  "username"?: string;
  "id"?: string;
  "transparency_label"?: unknown;
  "transparency_product"?: unknown;
  "transparency_product_enabled"?: boolean;
  "is_verified"?: boolean;
  "text_post_app_is_private"?: boolean;
  "has_onboarded_to_text_post_app"?: boolean;
  [key: string]: unknown;
};
  "text_post_app_info"?: {
  "show_header_follow"?: boolean;
  "is_markup"?: boolean;
  "custom_feed_preview_info"?: unknown;
  "link_preview_attachment"?: unknown;
  "linked_inline_media"?: unknown;
  "special_effects_enabled_str"?: string;
  "text_fragments"?: {
  "fragments"?: Array<{
  "fragment_type"?: string;
  "link_fragment"?: unknown;
  "mention_fragment"?: unknown;
  "plaintext"?: string;
  "tag_fragment"?: unknown;
  "linkified_web_url"?: unknown;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  "reshare_count"?: number;
  "direct_reply_count"?: number;
  "repost_count"?: number;
  "quote_count"?: number;
  "share_info"?: {
  "quoted_attachment_author_attribution_allowed"?: boolean;
  "quoted_attachment_post_unavailable"?: boolean;
  "quoted_attachment_post"?: unknown;
  "quoted_post"?: unknown;
  "reposted_post"?: unknown;
  [key: string]: unknown;
};
  "reply_to_author"?: unknown;
  "reply_control"?: string;
  "private_reply_partner"?: unknown;
  "self_thread_count"?: number;
  "tag_header"?: unknown;
  "root_post_author"?: unknown;
  "pinned_post_info"?: {
  "is_pinned_to_parent_post"?: boolean;
  "is_pinned_to_profile"?: boolean;
  [key: string]: unknown;
};
  "related_trends_info"?: unknown;
  "is_reply"?: boolean;
  "is_post_unavailable"?: boolean;
  "post_unavailable_reason"?: unknown;
  "hush_info"?: unknown;
  [key: string]: unknown;
};
  "is_paid_partnership"?: unknown;
  "audio"?: unknown;
  "caption"?: {
  "text"?: string;
  "pk"?: string;
  "has_translation"?: unknown;
  [key: string]: unknown;
};
  "caption_is_edited"?: boolean;
  "transcription_data"?: unknown;
  "carousel_media"?: unknown;
  "code"?: string;
  "image_versions2"?: {
  "candidates"?: Array<{
  "height"?: number;
  "url"?: string;
  "width"?: number;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  "original_height"?: number;
  "original_width"?: number;
  "accessibility_caption"?: string;
  "video_versions"?: unknown;
  "has_audio"?: unknown;
  "media_type"?: number;
  "caption_add_on"?: unknown;
  "giphy_media_info"?: unknown;
  "media_overlay_info"?: unknown;
  "sharing_friction_info"?: {
  "should_have_sharing_friction"?: boolean;
  "sharing_friction_payload"?: unknown;
  [key: string]: unknown;
};
  "like_count"?: number;
  "metaPlace"?: unknown;
  "meta_place"?: unknown;
  "gen_ai_detection_method"?: unknown;
  "taken_at"?: number;
  "organic_tracking_token"?: string;
  "logging_info_token"?: unknown;
  "like_and_view_counts_disabled"?: boolean;
  "url"?: string;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
}) | ({
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "posts"?: Array<{
  "id"?: string;
  "pk"?: string;
  "caption"?: {
  "text"?: string;
  "pk"?: string;
  "has_translation"?: unknown;
  [key: string]: unknown;
};
  "code"?: string;
  "like_count"?: number;
  "taken_at"?: number;
  "user"?: {
  "friendship_status"?: unknown;
  "pk"?: string;
  "profile_pic_url"?: string;
  "username"?: string;
  "id"?: string;
  "transparency_label"?: unknown;
  "transparency_product"?: unknown;
  "transparency_product_enabled"?: boolean;
  "is_verified"?: boolean;
  "text_post_app_is_private"?: boolean;
  "has_onboarded_to_text_post_app"?: boolean;
  [key: string]: unknown;
};
  "url"?: string;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
});

export type GetV1ThreadsPostParams = {
  "url": string;
  "trim"?: boolean;
  "cache_max_age"?: "1d" | "3d" | "7d" | "14d" | "30d";
};

export type GetV1ThreadsPostResponse = ({
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "post"?: {
  "id"?: string;
  "pk"?: string;
  "user"?: {
  "friendship_status"?: unknown;
  "pk"?: string;
  "profile_pic_url"?: string;
  "username"?: string;
  "id"?: string;
  "transparency_label"?: unknown;
  "transparency_product"?: unknown;
  "transparency_product_enabled"?: boolean;
  "is_verified"?: boolean;
  "text_post_app_is_private"?: boolean;
  "has_onboarded_to_text_post_app"?: boolean;
  [key: string]: unknown;
};
  "text_post_app_info"?: {
  "show_header_follow"?: boolean;
  "is_markup"?: boolean;
  "custom_feed_preview_info"?: unknown;
  "link_preview_attachment"?: unknown;
  "linked_inline_media"?: unknown;
  "special_effects_enabled_str"?: string;
  "text_fragments"?: {
  "fragments"?: Array<{
  "fragment_type"?: string;
  "link_fragment"?: unknown;
  "mention_fragment"?: unknown;
  "plaintext"?: string;
  "tag_fragment"?: unknown;
  "linkified_web_url"?: unknown;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  "reshare_count"?: number;
  "direct_reply_count"?: number;
  "repost_count"?: number;
  "quote_count"?: number;
  "share_info"?: {
  "quoted_attachment_author_attribution_allowed"?: boolean;
  "quoted_attachment_post_unavailable"?: boolean;
  "quoted_attachment_post"?: unknown;
  "quoted_post"?: unknown;
  "reposted_post"?: unknown;
  [key: string]: unknown;
};
  "reply_to_author"?: unknown;
  "reply_control"?: string;
  "private_reply_partner"?: unknown;
  "self_thread_count"?: unknown;
  "tag_header"?: {
  "display_name"?: string;
  "id"?: string;
  [key: string]: unknown;
};
  "root_post_author"?: unknown;
  "pinned_post_info"?: {
  "is_pinned_to_parent_post"?: boolean;
  "is_pinned_to_profile"?: boolean;
  [key: string]: unknown;
};
  "related_trends_info"?: unknown;
  "is_reply"?: boolean;
  "is_post_unavailable"?: boolean;
  "post_unavailable_reason"?: unknown;
  "hush_info"?: unknown;
  "can_private_reply"?: boolean;
  "can_reply"?: boolean;
  [key: string]: unknown;
};
  "is_paid_partnership"?: unknown;
  "audio"?: unknown;
  "caption"?: {
  "text"?: string;
  "pk"?: string;
  "has_translation"?: unknown;
  [key: string]: unknown;
};
  "caption_is_edited"?: boolean;
  "transcription_data"?: unknown;
  "carousel_media"?: unknown;
  "code"?: string;
  "image_versions2"?: {
  "candidates"?: Array<{
  "height"?: number;
  "url"?: string;
  "width"?: number;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  "original_height"?: number;
  "original_width"?: number;
  "accessibility_caption"?: string;
  "video_versions"?: unknown;
  "has_audio"?: unknown;
  "media_type"?: number;
  "caption_add_on"?: unknown;
  "giphy_media_info"?: unknown;
  "media_overlay_info"?: unknown;
  "sharing_friction_info"?: {
  "should_have_sharing_friction"?: boolean;
  "sharing_friction_payload"?: unknown;
  [key: string]: unknown;
};
  "like_count"?: number;
  "metaPlace"?: unknown;
  "meta_place"?: unknown;
  "gen_ai_detection_method"?: unknown;
  "taken_at"?: number;
  "organic_tracking_token"?: string;
  "logging_info_token"?: unknown;
  "like_and_view_counts_disabled"?: boolean;
  "view_counts"?: number;
  [key: string]: unknown;
};
  "comments"?: Array<{
  "id"?: string;
  "pk"?: string;
  "user"?: {
  "friendship_status"?: unknown;
  "pk"?: string;
  "profile_pic_url"?: string;
  "username"?: string;
  "id"?: string;
  "transparency_label"?: unknown;
  "transparency_product"?: unknown;
  "transparency_product_enabled"?: boolean;
  "is_verified"?: boolean;
  "text_post_app_is_private"?: boolean;
  "has_onboarded_to_text_post_app"?: boolean;
  [key: string]: unknown;
};
  "text_post_app_info"?: {
  "show_header_follow"?: boolean;
  "is_markup"?: boolean;
  "custom_feed_preview_info"?: unknown;
  "link_preview_attachment"?: unknown;
  "linked_inline_media"?: unknown;
  "special_effects_enabled_str"?: string;
  "text_fragments"?: {
  "fragments"?: Array<{
  "fragment_type"?: string;
  "link_fragment"?: unknown;
  "mention_fragment"?: unknown;
  "plaintext"?: string;
  "tag_fragment"?: unknown;
  "linkified_web_url"?: unknown;
  "styling_info"?: unknown;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  "reshare_count"?: unknown;
  "direct_reply_count"?: number;
  "repost_count"?: number;
  "quote_count"?: number;
  "share_info"?: {
  "quoted_attachment_author_attribution_allowed"?: boolean;
  "quoted_attachment_post_unavailable"?: boolean;
  "quoted_attachment_post"?: unknown;
  "quoted_post"?: unknown;
  "reposted_post"?: unknown;
  [key: string]: unknown;
};
  "reply_to_author"?: {
  "username"?: string;
  "id"?: string;
  [key: string]: unknown;
};
  "reply_control"?: string;
  "private_reply_partner"?: unknown;
  "self_thread_count"?: unknown;
  "tag_header"?: unknown;
  "root_post_author"?: {
  "pk"?: string;
  "id"?: string;
  [key: string]: unknown;
};
  "pinned_post_info"?: {
  "is_pinned_to_parent_post"?: boolean;
  "is_pinned_to_profile"?: boolean;
  [key: string]: unknown;
};
  "related_trends_info"?: unknown;
  "is_reply"?: boolean;
  "is_post_unavailable"?: boolean;
  "post_unavailable_reason"?: unknown;
  "hush_info"?: unknown;
  "can_private_reply"?: boolean;
  "can_reply"?: boolean;
  [key: string]: unknown;
};
  "is_paid_partnership"?: unknown;
  "audio"?: unknown;
  "caption"?: {
  "text"?: string;
  "pk"?: string;
  "has_translation"?: unknown;
  [key: string]: unknown;
};
  "caption_is_edited"?: boolean;
  "transcription_data"?: unknown;
  "carousel_media"?: unknown;
  "code"?: string;
  "image_versions2"?: {
  "candidates"?: Array<unknown>;
  [key: string]: unknown;
};
  "original_height"?: number;
  "original_width"?: number;
  "accessibility_caption"?: unknown;
  "video_versions"?: unknown;
  "has_audio"?: unknown;
  "media_type"?: number;
  "caption_add_on"?: unknown;
  "giphy_media_info"?: unknown;
  "media_overlay_info"?: unknown;
  "sharing_friction_info"?: {
  "should_have_sharing_friction"?: boolean;
  "sharing_friction_payload"?: unknown;
  [key: string]: unknown;
};
  "like_count"?: number;
  "metaPlace"?: unknown;
  "meta_place"?: unknown;
  "gen_ai_detection_method"?: unknown;
  "taken_at"?: number;
  "organic_tracking_token"?: string;
  "logging_info_token"?: unknown;
  "like_and_view_counts_disabled"?: boolean;
  [key: string]: unknown;
}>;
  "relatedPosts"?: Array<{
  "id"?: string;
  "pk"?: string;
  "user"?: {
  "friendship_status"?: unknown;
  "pk"?: string;
  "profile_pic_url"?: string;
  "username"?: string;
  "id"?: string;
  "transparency_label"?: unknown;
  "transparency_product"?: unknown;
  "transparency_product_enabled"?: boolean;
  "is_verified"?: boolean;
  "text_post_app_is_private"?: boolean;
  "has_onboarded_to_text_post_app"?: boolean;
  [key: string]: unknown;
};
  "text_post_app_info"?: {
  "show_header_follow"?: boolean;
  "is_markup"?: boolean;
  "custom_feed_preview_info"?: unknown;
  "link_preview_attachment"?: unknown;
  "linked_inline_media"?: unknown;
  "special_effects_enabled_str"?: string;
  "text_fragments"?: {
  "fragments"?: Array<{
  "fragment_type"?: string;
  "link_fragment"?: unknown;
  "mention_fragment"?: unknown;
  "plaintext"?: string;
  "tag_fragment"?: unknown;
  "linkified_web_url"?: unknown;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  "reshare_count"?: unknown;
  "direct_reply_count"?: number;
  "repost_count"?: number;
  "quote_count"?: number;
  "share_info"?: {
  "quoted_attachment_author_attribution_allowed"?: boolean;
  "quoted_attachment_post_unavailable"?: boolean;
  "quoted_attachment_post"?: unknown;
  "quoted_post"?: unknown;
  "reposted_post"?: unknown;
  [key: string]: unknown;
};
  "reply_to_author"?: unknown;
  "reply_control"?: string;
  "private_reply_partner"?: unknown;
  "self_thread_count"?: unknown;
  "tag_header"?: unknown;
  "root_post_author"?: unknown;
  "pinned_post_info"?: {
  "is_pinned_to_parent_post"?: boolean;
  "is_pinned_to_profile"?: boolean;
  [key: string]: unknown;
};
  "related_trends_info"?: unknown;
  "is_reply"?: boolean;
  "is_post_unavailable"?: boolean;
  "post_unavailable_reason"?: unknown;
  "hush_info"?: unknown;
  [key: string]: unknown;
};
  "is_paid_partnership"?: unknown;
  "audio"?: unknown;
  "caption"?: {
  "text"?: string;
  "pk"?: string;
  "has_translation"?: unknown;
  [key: string]: unknown;
};
  "caption_is_edited"?: boolean;
  "transcription_data"?: unknown;
  "carousel_media"?: unknown;
  "code"?: string;
  "image_versions2"?: {
  "candidates"?: Array<unknown>;
  [key: string]: unknown;
};
  "original_height"?: number;
  "original_width"?: number;
  "accessibility_caption"?: unknown;
  "video_versions"?: unknown;
  "has_audio"?: unknown;
  "media_type"?: number;
  "caption_add_on"?: unknown;
  "giphy_media_info"?: unknown;
  "media_overlay_info"?: unknown;
  "sharing_friction_info"?: {
  "should_have_sharing_friction"?: boolean;
  "sharing_friction_payload"?: unknown;
  [key: string]: unknown;
};
  "like_count"?: number;
  "metaPlace"?: unknown;
  "meta_place"?: unknown;
  "gen_ai_detection_method"?: unknown;
  "taken_at"?: number;
  "organic_tracking_token"?: string;
  "logging_info_token"?: unknown;
  "like_and_view_counts_disabled"?: boolean;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
}) | ({
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "post"?: {
  "id"?: string;
  "pk"?: string;
  "caption"?: {
  "text"?: string;
  "pk"?: string;
  "has_translation"?: unknown;
  [key: string]: unknown;
};
  "code"?: string;
  "like_count"?: number;
  "taken_at"?: number;
  "user"?: {
  "pk"?: string;
  "friendship_status"?: unknown;
  "profile_pic_url"?: string;
  "username"?: string;
  "id"?: string;
  "full_name"?: string;
  "transparency_label"?: unknown;
  "transparency_product"?: unknown;
  "transparency_product_enabled"?: boolean;
  "is_verified"?: boolean;
  "text_post_app_is_private"?: boolean;
  "has_onboarded_to_text_post_app"?: boolean;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "comments"?: Array<{
  "id"?: string;
  "pk"?: string;
  "caption"?: {
  "text"?: string;
  "pk"?: string;
  "has_translation"?: boolean;
  [key: string]: unknown;
};
  "code"?: string;
  "like_count"?: number;
  "taken_at"?: number;
  "user"?: {
  "pk"?: string;
  "friendship_status"?: unknown;
  "profile_pic_url"?: string;
  "username"?: string;
  "id"?: string;
  "full_name"?: string;
  "transparency_label"?: unknown;
  "transparency_product"?: unknown;
  "transparency_product_enabled"?: boolean;
  "is_verified"?: boolean;
  "text_post_app_is_private"?: boolean;
  "has_onboarded_to_text_post_app"?: boolean;
  [key: string]: unknown;
};
  [key: string]: unknown;
}>;
  "relatedPosts"?: Array<{
  "id"?: string;
  "pk"?: string;
  "caption"?: {
  "text"?: string;
  "pk"?: string;
  "has_translation"?: unknown;
  [key: string]: unknown;
};
  "code"?: string;
  "like_count"?: number;
  "taken_at"?: number;
  "user"?: {
  "pk"?: string;
  "friendship_status"?: unknown;
  "profile_pic_url"?: string;
  "username"?: string;
  "id"?: string;
  "full_name"?: string;
  "transparency_label"?: unknown;
  "transparency_product"?: unknown;
  "transparency_product_enabled"?: boolean;
  "is_verified"?: boolean;
  "text_post_app_is_private"?: boolean;
  "has_onboarded_to_text_post_app"?: boolean;
  [key: string]: unknown;
};
  [key: string]: unknown;
}>;
  [key: string]: unknown;
});

export type GetV1ThreadsSearchParams = {
  "query": string;
  "start_date"?: string;
  "end_date"?: string;
  "trim"?: boolean;
};

export type GetV1ThreadsSearchResponse = ({
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "posts"?: Array<{
  "id"?: string;
  "pk"?: string;
  "user"?: {
  "friendship_status"?: unknown;
  "pk"?: string;
  "profile_pic_url"?: string;
  "username"?: string;
  "id"?: string;
  "transparency_label"?: unknown;
  "transparency_product"?: unknown;
  "transparency_product_enabled"?: boolean;
  "is_verified"?: boolean;
  "text_post_app_is_private"?: boolean;
  "has_onboarded_to_text_post_app"?: boolean;
  [key: string]: unknown;
};
  "text_post_app_info"?: {
  "show_header_follow"?: unknown;
  "is_markup"?: unknown;
  "custom_feed_preview_info"?: unknown;
  "link_preview_attachment"?: unknown;
  "linked_inline_media"?: unknown;
  "special_effects_enabled_str"?: string;
  "text_fragments"?: {
  "fragments"?: Array<{
  "fragment_type"?: string;
  "link_fragment"?: unknown;
  "mention_fragment"?: unknown;
  "plaintext"?: string;
  "tag_fragment"?: unknown;
  "linkified_web_url"?: unknown;
  "styling_info"?: unknown;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  "reshare_count"?: number;
  "direct_reply_count"?: number;
  "repost_count"?: number;
  "quote_count"?: number;
  "share_info"?: {
  "quoted_attachment_author_attribution_allowed"?: boolean;
  "quoted_attachment_post_unavailable"?: boolean;
  "quoted_attachment_post"?: unknown;
  "quoted_post"?: unknown;
  "reposted_post"?: unknown;
  [key: string]: unknown;
};
  "reply_to_author"?: unknown;
  "reply_control"?: string;
  "private_reply_partner"?: unknown;
  "self_thread_count"?: unknown;
  "tag_header"?: unknown;
  "root_post_author"?: unknown;
  "pinned_post_info"?: unknown;
  "related_trends_info"?: unknown;
  "is_reply"?: boolean;
  "is_post_unavailable"?: boolean;
  "post_unavailable_reason"?: unknown;
  "hush_info"?: unknown;
  [key: string]: unknown;
};
  "is_paid_partnership"?: unknown;
  "audio"?: unknown;
  "caption"?: {
  "text"?: string;
  "pk"?: string;
  "has_translation"?: unknown;
  [key: string]: unknown;
};
  "caption_is_edited"?: boolean;
  "transcription_data"?: unknown;
  "carousel_media"?: unknown;
  "code"?: string;
  "image_versions2"?: {
  "candidates"?: Array<unknown>;
  [key: string]: unknown;
};
  "original_height"?: number;
  "original_width"?: number;
  "accessibility_caption"?: unknown;
  "video_versions"?: unknown;
  "has_audio"?: unknown;
  "media_type"?: number;
  "caption_add_on"?: unknown;
  "giphy_media_info"?: unknown;
  "media_overlay_info"?: unknown;
  "sharing_friction_info"?: {
  "should_have_sharing_friction"?: boolean;
  "sharing_friction_payload"?: unknown;
  [key: string]: unknown;
};
  "like_count"?: number;
  "metaPlace"?: unknown;
  "meta_place"?: unknown;
  "gen_ai_detection_method"?: unknown;
  "taken_at"?: number;
  "organic_tracking_token"?: string;
  "logging_info_token"?: unknown;
  "like_and_view_counts_disabled"?: boolean;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
}) | ({
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "posts"?: Array<{
  "id"?: string;
  "pk"?: string;
  "caption"?: {
  "text"?: string;
  "pk"?: string;
  "has_translation"?: unknown;
  [key: string]: unknown;
};
  "code"?: string;
  "like_count"?: number;
  "taken_at"?: number;
  "user"?: {
  "pk"?: string;
  "friendship_status"?: unknown;
  "profile_pic_url"?: string;
  "username"?: string;
  "id"?: string;
  "full_name"?: string;
  "transparency_label"?: unknown;
  "transparency_product"?: unknown;
  "transparency_product_enabled"?: boolean;
  "is_verified"?: boolean;
  "text_post_app_is_private"?: boolean;
  "has_onboarded_to_text_post_app"?: boolean;
  [key: string]: unknown;
};
  [key: string]: unknown;
}>;
  [key: string]: unknown;
});

export type GetV1ThreadsSearchUsersParams = {
  "query": string;
};

export type GetV1ThreadsSearchUsersResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "users"?: Array<{
  "username"?: string;
  "pk"?: string;
  "is_active_on_text_post_app"?: boolean;
  "full_name"?: string;
  "profile_pic_url"?: string;
  "is_verified"?: boolean;
  "has_onboarded_to_text_post_app"?: boolean;
  "id"?: string;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};

export type GetV1BlueskyProfileParams = {
  "handle": string;
};

export type GetV1BlueskyProfileResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "did"?: string;
  "handle"?: string;
  "displayName"?: string;
  "avatar"?: string;
  "associated"?: {
  "lists"?: number;
  "feedgens"?: number;
  "starterPacks"?: number;
  "labeler"?: boolean;
  [key: string]: unknown;
};
  "labels"?: Array<unknown>;
  "createdAt"?: string;
  "verification"?: {
  "verifications"?: Array<{
  "issuer"?: string;
  "uri"?: string;
  "isValid"?: boolean;
  "createdAt"?: string;
  [key: string]: unknown;
}>;
  "verifiedStatus"?: string;
  "trustedVerifierStatus"?: string;
  [key: string]: unknown;
};
  "description"?: string;
  "indexedAt"?: string;
  "followersCount"?: number;
  "followsCount"?: number;
  "postsCount"?: number;
  [key: string]: unknown;
};

export type GetV1BlueskyUserPostsParams = {
  "handle"?: string;
  "user_id"?: string;
};

export type GetV1BlueskyUserPostsResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "feed"?: Array<{
  "uri"?: string;
  "cid"?: string;
  "author"?: {
  "did"?: string;
  "handle"?: string;
  "displayName"?: string;
  "avatar"?: string;
  "labels"?: Array<unknown>;
  "createdAt"?: string;
  "verification"?: {
  "verifications"?: Array<{
  "issuer"?: string;
  "uri"?: string;
  "isValid"?: boolean;
  "createdAt"?: string;
  [key: string]: unknown;
}>;
  "verifiedStatus"?: string;
  "trustedVerifierStatus"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "record"?: {
  "$type"?: string;
  "createdAt"?: string;
  "embed"?: {
  "$type"?: string;
  "card"?: {
  "description"?: string;
  "thumb"?: {
  "$type"?: string;
  "ref"?: {
  "$link"?: string;
  [key: string]: unknown;
};
  "mimeType"?: string;
  "size"?: number;
  [key: string]: unknown;
};
  "title"?: string;
  "uri"?: string;
  [key: string]: unknown;
};
  "external"?: {
  "description"?: string;
  "thumb"?: {
  "$type"?: string;
  "ref"?: {
  "$link"?: string;
  [key: string]: unknown;
};
  "mimeType"?: string;
  "size"?: number;
  [key: string]: unknown;
};
  "title"?: string;
  "uri"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "facets"?: Array<unknown>;
  "text"?: string;
  [key: string]: unknown;
};
  "embed"?: {
  [key: string]: unknown;
};
  "replyCount"?: number;
  "repostCount"?: number;
  "likeCount"?: number;
  "quoteCount"?: number;
  "indexedAt"?: string;
  "labels"?: Array<unknown>;
  [key: string]: unknown;
}>;
  "cursor"?: string;
  [key: string]: unknown;
};

export type GetV1BlueskyPostParams = {
  "url": string;
};

export type GetV1BlueskyPostResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "post"?: {
  "uri"?: string;
  "cid"?: string;
  "author"?: {
  "did"?: string;
  "handle"?: string;
  "displayName"?: string;
  "avatar"?: string;
  "labels"?: Array<unknown>;
  "createdAt"?: string;
  "verification"?: {
  "verifications"?: Array<{
  "issuer"?: string;
  "uri"?: string;
  "isValid"?: boolean;
  "createdAt"?: string;
  [key: string]: unknown;
}>;
  "verifiedStatus"?: string;
  "trustedVerifierStatus"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "record"?: {
  "$type"?: string;
  "createdAt"?: string;
  "embed"?: {
  "$type"?: string;
  "card"?: {
  "description"?: string;
  "thumb"?: {
  "$type"?: string;
  "ref"?: {
  "$link"?: string;
  [key: string]: unknown;
};
  "mimeType"?: string;
  "size"?: number;
  [key: string]: unknown;
};
  "title"?: string;
  "uri"?: string;
  [key: string]: unknown;
};
  "external"?: {
  "description"?: string;
  "thumb"?: {
  "$type"?: string;
  "ref"?: {
  "$link"?: string;
  [key: string]: unknown;
};
  "mimeType"?: string;
  "size"?: number;
  [key: string]: unknown;
};
  "title"?: string;
  "uri"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "facets"?: Array<unknown>;
  "text"?: string;
  [key: string]: unknown;
};
  "embed"?: {
  "$type"?: string;
  "external"?: {
  "uri"?: string;
  "title"?: string;
  "description"?: string;
  "thumb"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "replyCount"?: number;
  "repostCount"?: number;
  "likeCount"?: number;
  "quoteCount"?: number;
  "indexedAt"?: string;
  "labels"?: Array<unknown>;
  [key: string]: unknown;
};
  "replies"?: Array<{
  "$type"?: string;
  "post"?: {
  "uri"?: string;
  "cid"?: string;
  "author"?: {
  "did"?: string;
  "handle"?: string;
  "displayName"?: string;
  "avatar"?: string;
  "labels"?: Array<{
  "src"?: string;
  "uri"?: string;
  "cid"?: string;
  "val"?: string;
  "cts"?: string;
  [key: string]: unknown;
}>;
  "createdAt"?: string;
  [key: string]: unknown;
};
  "record"?: {
  "$type"?: string;
  "createdAt"?: string;
  "langs"?: Array<string>;
  "reply"?: {
  "parent"?: {
  "cid"?: string;
  "uri"?: string;
  [key: string]: unknown;
};
  "root"?: {
  "cid"?: string;
  "uri"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "text"?: string;
  [key: string]: unknown;
};
  "replyCount"?: number;
  "repostCount"?: number;
  "likeCount"?: number;
  "quoteCount"?: number;
  "indexedAt"?: string;
  "labels"?: Array<unknown>;
  [key: string]: unknown;
};
  "replies"?: Array<unknown>;
  "threadContext"?: {
  [key: string]: unknown;
};
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};

export type GetV1PinterestSearchParams = {
  "query": string;
  "cursor"?: string;
  "trim"?: boolean;
};

export type GetV1PinterestSearchResponse = ({
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "pins"?: Array<{
  "node_id"?: string;
  "url"?: string;
  "auto_alt_text"?: string;
  "id"?: string;
  "is_promoted"?: boolean;
  "description"?: string;
  "title"?: string;
  "images"?: {
  "orig"?: {
  "width"?: number;
  "height"?: number;
  "url"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "link"?: string;
  "domain"?: string;
  "seo_alt_text"?: string;
  "board"?: {
  "node_id"?: string;
  "name"?: string;
  "cover_images"?: {
  "222x"?: {
  "url"?: string;
  "width"?: number;
  "height"?: unknown;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "owner"?: {
  "node_id"?: string;
  "verified_identity"?: {
  [key: string]: unknown;
};
  "follower_count"?: number;
  "full_name"?: string;
  "image_large_url"?: string;
  "is_ads_only_profile"?: boolean;
  "id"?: string;
  "image_small_url"?: string;
  "image_medium_url"?: string;
  "ads_only_profile_site"?: unknown;
  "is_primary_website_verified"?: boolean;
  "is_verified_merchant"?: boolean;
  "username"?: string;
  [key: string]: unknown;
};
  "id"?: string;
  "url"?: string;
  "collaborating_users"?: Array<unknown>;
  "images"?: {
  "170x"?: Array<{
  "url"?: string;
  "width"?: number;
  "height"?: number;
  "dominant_color"?: string;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  "pin_count"?: number;
  "is_collaborative"?: boolean;
  "section_count"?: number;
  "board_order_modified_at"?: string;
  "type"?: string;
  "collaborator_count"?: number;
  [key: string]: unknown;
};
  "grid_title"?: string;
  "native_creator"?: unknown;
  "created_at"?: string;
  "pinner"?: {
  "node_id"?: string;
  "verified_identity"?: {
  [key: string]: unknown;
};
  "follower_count"?: number;
  "full_name"?: string;
  "image_large_url"?: string;
  "is_ads_only_profile"?: boolean;
  "id"?: string;
  "image_small_url"?: string;
  "image_medium_url"?: string;
  "ads_only_profile_site"?: unknown;
  "is_primary_website_verified"?: boolean;
  "is_verified_merchant"?: boolean;
  "username"?: string;
  [key: string]: unknown;
};
  "videos"?: unknown;
  "story_pin_data"?: unknown;
  [key: string]: unknown;
}>;
  "cursor"?: string;
  [key: string]: unknown;
}) | ({
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "pins"?: Array<{
  "id"?: string;
  "url"?: string;
  "description"?: string;
  "created_at"?: string;
  "pinner"?: {
  "node_id"?: string;
  "full_name"?: string;
  "is_ads_only_profile"?: boolean;
  "username"?: string;
  "image_medium_url"?: string;
  "is_primary_website_verified"?: boolean;
  "follower_count"?: number;
  "ads_only_profile_site"?: unknown;
  "id"?: string;
  "is_verified_merchant"?: boolean;
  "image_large_url"?: string;
  "verified_identity"?: {
  [key: string]: unknown;
};
  "image_small_url"?: string;
  [key: string]: unknown;
};
  "images"?: {
  "170x"?: {
  "width"?: number;
  "height"?: number;
  "url"?: string;
  [key: string]: unknown;
};
  "236x"?: {
  "width"?: number;
  "height"?: number;
  "url"?: string;
  [key: string]: unknown;
};
  "474x"?: {
  "width"?: number;
  "height"?: number;
  "url"?: string;
  [key: string]: unknown;
};
  "736x"?: {
  "width"?: number;
  "height"?: number;
  "url"?: string;
  [key: string]: unknown;
};
  "orig"?: {
  "width"?: number;
  "height"?: number;
  "url"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  [key: string]: unknown;
}>;
  "cursor"?: string;
  [key: string]: unknown;
});

export type GetV1PinterestPinParams = {
  "url": string;
  "trim"?: boolean;
  "cache_max_age"?: "1d" | "3d" | "7d" | "14d" | "30d";
};

export type GetV1PinterestPinResponse = ({
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "altText"?: unknown;
  "autoAltText"?: string;
  "closeupUnifiedDescription"?: string;
  "description"?: string;
  "descriptionHtml"?: string;
  "dominantColor"?: string;
  "originPinner"?: {
  "entityId"?: string;
  "id"?: string;
  "username"?: string;
  "imageMediumUrl"?: string;
  "blockedByMe"?: boolean;
  "explicitlyFollowedByMe"?: boolean;
  "followerCount"?: number;
  "fullName"?: string;
  "imageLargeUrl"?: string;
  "imageSmallUrl"?: string;
  "isVerifiedMerchant"?: boolean;
  "verifiedIdentity"?: {
  "verified"?: unknown;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "embed"?: unknown;
  "gridTitle"?: string;
  "imageSignature"?: string;
  "isGoLinkless"?: boolean;
  "digitalMediaSourceType"?: unknown;
  "link"?: string;
  "mobileLink"?: unknown;
  "pinner"?: {
  "blockedByMe"?: boolean;
  "id"?: string;
  "entityId"?: string;
  "__typename"?: string;
  "fullName"?: string;
  "imageSmallUrl"?: string;
  "imageLargeUrl"?: string;
  "isVerifiedMerchant"?: boolean;
  "verifiedIdentity"?: {
  "verified"?: unknown;
  [key: string]: unknown;
};
  "username"?: string;
  "imageMediumUrl"?: string;
  "explicitlyFollowedByMe"?: boolean;
  "firstName"?: string;
  "followerCount"?: number;
  [key: string]: unknown;
};
  "pinJoin"?: {
  "visualAnnotation"?: Array<string>;
  "shoppingKlpUrls"?: Array<string>;
  "annotationsWithLinksArray"?: Array<{
  "name"?: string;
  "url"?: string;
  [key: string]: unknown;
}>;
  "seoCanonicalDomain"?: string;
  "seoCanonicalUrl"?: string;
  [key: string]: unknown;
};
  "title"?: string;
  "trackedLink"?: string;
  "trackingParams"?: string;
  "isViewedByOwnerOrEmployeeOrPartnerOfBusiness"?: unknown;
  "videos"?: unknown;
  "imageSpec_236x"?: {
  "height"?: number;
  "width"?: number;
  "url"?: string;
  [key: string]: unknown;
};
  "imageSpec_136x136"?: {
  "height"?: number;
  "width"?: number;
  "url"?: string;
  [key: string]: unknown;
};
  "imageSpec_60x60"?: {
  "url"?: string;
  [key: string]: unknown;
};
  "imageSpec_170x"?: {
  "url"?: string;
  [key: string]: unknown;
};
  "imageSpec_474x"?: {
  "url"?: string;
  "height"?: number;
  "width"?: number;
  [key: string]: unknown;
};
  "imageSpec_564x"?: {
  "url"?: string;
  "height"?: number;
  "width"?: number;
  [key: string]: unknown;
};
  "imageSpec_736x"?: {
  "url"?: string;
  "height"?: number;
  "width"?: number;
  [key: string]: unknown;
};
  "imageSpec_600x315"?: {
  "url"?: string;
  [key: string]: unknown;
};
  "imageSpec_orig"?: {
  "url"?: string;
  "height"?: number;
  "width"?: number;
  [key: string]: unknown;
};
  "entityId"?: string;
  "isDownstreamPromotion"?: boolean;
  "category"?: string;
  "domain"?: string;
  "isPromoted"?: boolean;
  "linkDomain"?: {
  "officialUser"?: {
  "imageMediumUrl"?: string;
  "id"?: string;
  "entityId"?: string;
  "fullName"?: string;
  "imageSmallUrl"?: string;
  "isPrimaryWebsiteVerified"?: boolean;
  "username"?: string;
  "blockedByMe"?: boolean;
  "explicitlyFollowedByMe"?: boolean;
  "followerCount"?: number;
  "imageLargeUrl"?: string;
  "isVerifiedMerchant"?: boolean;
  "verifiedIdentity"?: {
  "verified"?: unknown;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "id"?: string;
  [key: string]: unknown;
};
  "promoter"?: unknown;
  "isEligibleForPdp"?: boolean;
  "isOosProduct"?: boolean;
  "isStaleProduct"?: boolean;
  "shoppingFlags"?: Array<unknown>;
  "aggregatedPinData"?: {
  "entityId"?: string;
  "id"?: string;
  "aggregatedStats"?: {
  "saves"?: number;
  [key: string]: unknown;
};
  "commentCount"?: number;
  "didItData"?: {
  "imagesCount"?: number;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "isEligibleForAggregatedComments"?: boolean;
  "richMetadata"?: {
  "recipe"?: {
  "name"?: string;
  "fromAggregatedData"?: boolean;
  "categorizedIngredients"?: Array<{
  "__typename"?: string;
  "category"?: string;
  "ingredients"?: Array<{
  "amt"?: string;
  "name"?: string;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
}>;
  "displayCookTime"?: number;
  "servingsSummary"?: {
  "__typename"?: string;
  "serves"?: string;
  "summary"?: string;
  [key: string]: unknown;
};
  "aggregateRating"?: unknown;
  "diets"?: Array<string>;
  "cookTimes"?: {
  "total"?: {
  "h"?: number;
  "m"?: number;
  [key: string]: unknown;
};
  "cook"?: {
  "h"?: number;
  "m"?: number;
  [key: string]: unknown;
};
  "prep"?: {
  "h"?: unknown;
  "m"?: number;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "article"?: {
  "__typename"?: string;
  "datePublished"?: string;
  [key: string]: unknown;
};
  "description"?: string;
  "title"?: string;
  "products"?: unknown;
  "aggregateRating"?: unknown;
  "tutorial"?: unknown;
  "siteName"?: string;
  "url"?: string;
  [key: string]: unknown;
};
  "totalReactionCount"?: number;
  "board"?: {
  "privacy"?: string;
  "url"?: string;
  "name"?: string;
  "id"?: string;
  "entityId"?: string;
  "pinCount"?: number;
  "sectionCount"?: number;
  "boardOrderModifiedAt"?: string;
  "coverImageSpec_222x"?: {
  "url"?: string;
  [key: string]: unknown;
};
  "coverImageSpec_400x300"?: {
  "url"?: string;
  [key: string]: unknown;
};
  "coverImageSpec_216x146"?: {
  "url"?: string;
  [key: string]: unknown;
};
  "imageCoverHdUrl"?: string;
  "imageCoverUrl"?: string;
  "imageThumbnailUrl"?: string;
  "collaboratedByMe"?: boolean;
  "isCollaborative"?: boolean;
  "owner"?: {
  "entityId"?: string;
  "id"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "richSummary"?: {
  "displayName"?: string;
  "products"?: Array<unknown>;
  [key: string]: unknown;
};
  "storyPinDataId"?: unknown;
  "storyPinData"?: unknown;
  "nativeCreator"?: {
  "isVerifiedMerchant"?: boolean;
  "verifiedIdentity"?: {
  "verified"?: unknown;
  [key: string]: unknown;
};
  "id"?: string;
  "entityId"?: string;
  "fullName"?: string;
  "imageMediumUrl"?: string;
  "imageSmallUrl"?: string;
  "username"?: string;
  "blockedByMe"?: boolean;
  "explicitlyFollowedByMe"?: boolean;
  "followerCount"?: number;
  "imageLargeUrl"?: string;
  "profileUrl"?: string;
  [key: string]: unknown;
};
  "shareCount"?: number;
  "reactionCountsData"?: Array<{
  "reactionCount"?: number;
  "reactionType"?: number;
  [key: string]: unknown;
}>;
  "sponsorship"?: unknown;
  "closeupDescription"?: string;
  "genAiTopics"?: unknown;
  "recommendationReason"?: unknown;
  "seeMoreUserFeedback"?: unknown;
  "adData"?: unknown;
  "adMatchReason"?: number;
  "sourceInterest"?: unknown;
  "adTargetingAttribution"?: unknown;
  "promotedPartnershipAdvertiserName"?: unknown;
  "promotedPartnershipAttributionName"?: unknown;
  "isEligibleForPromotedPartnership"?: boolean;
  "isThirdPartyAd"?: boolean;
  "commentsDisabled"?: boolean;
  "doneByMe"?: boolean;
  "closeupAttribution"?: {
  "entityId"?: string;
  "username"?: string;
  "id"?: string;
  "__typename"?: string;
  "imageMediumUrl"?: string;
  "followerCount"?: number;
  "followedByMe"?: boolean;
  "isAdsOnlyProfile"?: boolean;
  "adsOnlyProfileSite"?: unknown;
  "verifiedIdentity"?: {
  "verified"?: unknown;
  [key: string]: unknown;
};
  "isVerifiedMerchant"?: boolean;
  "fullName"?: string;
  [key: string]: unknown;
};
  "isHidden"?: boolean;
  "isUnsafe"?: boolean;
  "carouselData"?: unknown;
  "image236x"?: {
  "height"?: number;
  "url"?: string;
  "width"?: number;
  [key: string]: unknown;
};
  "image474x"?: {
  "height"?: number;
  "url"?: string;
  "width"?: number;
  [key: string]: unknown;
};
  "image564x"?: {
  "height"?: number;
  "url"?: string;
  "width"?: number;
  [key: string]: unknown;
};
  "image736x"?: {
  "height"?: number;
  "url"?: string;
  "width"?: number;
  [key: string]: unknown;
};
  "visualObjects"?: Array<{
  "isStela"?: boolean;
  "h"?: number;
  "w"?: number;
  "x"?: number;
  "y"?: number;
  "label"?: string;
  [key: string]: unknown;
}>;
  "affiliateLink"?: unknown;
  "shipsToUserCountry"?: boolean;
  "relatedArticle"?: {
  "_id"?: unknown;
  "mainImageUrl"?: unknown;
  "title"?: unknown;
  "urlPath"?: unknown;
  [key: string]: unknown;
};
  "isRepin"?: boolean;
  "favoriteUserCount"?: number;
  "favoritedByMe"?: boolean;
  "createdAt"?: string;
  "attribution"?: unknown;
  "mediaAttribution"?: unknown;
  "seoDescription"?: string;
  "seoNoindexReason"?: unknown;
  "seoTitle"?: string;
  "repinCount"?: number;
  "seoUrl"?: string;
  "priceCurrency"?: string;
  "id"?: string;
  [key: string]: unknown;
}) | ({
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "entityId"?: string;
  "seoAltText"?: string;
  "originPinner"?: {
  "entityId"?: string;
  "id"?: string;
  "username"?: string;
  "imageMediumUrl"?: string;
  "blockedByMe"?: boolean;
  "explicitlyFollowedByMe"?: boolean;
  "followerCount"?: number;
  "fullName"?: string;
  "imageLargeUrl"?: string;
  "imageSmallUrl"?: string;
  "isVerifiedMerchant"?: boolean;
  "verifiedIdentity"?: {
  "verified"?: unknown;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "pinner"?: {
  "blockedByMe"?: boolean;
  "id"?: string;
  "entityId"?: string;
  "__typename"?: string;
  "fullName"?: string;
  "imageSmallUrl"?: string;
  "imageLargeUrl"?: string;
  "explicitlyFollowedByMe"?: boolean;
  "username"?: string;
  "imageMediumUrl"?: string;
  "firstName"?: string;
  "followerCount"?: number;
  "isVerifiedMerchant"?: boolean;
  "verifiedIdentity"?: {
  "verified"?: unknown;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "imageSpec_orig"?: {
  "url"?: string;
  [key: string]: unknown;
};
  "description"?: string;
  "shareCount"?: number;
  "nativeCreator"?: unknown;
  "createdAt"?: string;
  "repinCount"?: number;
  "totalReactionCount"?: number;
  [key: string]: unknown;
});

export type GetV1PinterestUserBoardsParams = {
  "handle": string;
  "trim"?: boolean;
};

export type GetV1PinterestUserBoardsResponse = ({
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "boards"?: Array<{
  "node_id"?: string;
  "collaborating_users"?: Array<unknown>;
  "name"?: string;
  "owner"?: {
  "node_id"?: string;
  "is_private_profile"?: boolean;
  "ads_only_profile_site"?: unknown;
  "type"?: string;
  "is_default_image"?: boolean;
  "explicitly_followed_by_me"?: boolean;
  "is_verified_merchant"?: boolean;
  "verified_identity"?: {
  [key: string]: unknown;
};
  "full_name"?: string;
  "image_medium_url"?: string;
  "id"?: string;
  "domain_verified"?: boolean;
  "is_partner"?: boolean;
  "username"?: string;
  "is_ads_only_profile"?: boolean;
  [key: string]: unknown;
};
  "board_order_modified_at"?: string;
  "description"?: string;
  "collaborated_by_me"?: boolean;
  "created_at"?: string;
  "url"?: string;
  "allow_homefeed_recommendations"?: boolean;
  "collaborator_requests_enabled"?: boolean;
  "followed_by_me"?: boolean;
  "collaborator_count"?: number;
  "is_ads_only"?: boolean;
  "pin_count"?: number;
  "images"?: {
  "170x"?: Array<{
  "url"?: string;
  "width"?: number;
  "height"?: number;
  "dominant_color"?: string;
  [key: string]: unknown;
}>;
  "236x"?: Array<{
  "url"?: string;
  "width"?: number;
  "height"?: number;
  "dominant_color"?: string;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  "id"?: string;
  "should_show_more_ideas"?: boolean;
  "type"?: string;
  "access"?: Array<unknown>;
  "cover_pin"?: {
  "pin_id"?: string;
  "image_signature"?: string;
  "timestamp"?: number;
  [key: string]: unknown;
};
  "has_custom_cover"?: boolean;
  "viewer_collaborator_join_requested"?: boolean;
  "section_count"?: number;
  "privacy"?: string;
  "follower_count"?: number;
  "should_show_board_collaborators"?: boolean;
  "image_cover_url"?: string;
  "image_cover_hd_url"?: string;
  "event_date"?: unknown;
  "event_start_date"?: unknown;
  "cover_images"?: {
  "200x150"?: {
  "url"?: string;
  "width"?: number;
  "height"?: number;
  [key: string]: unknown;
};
  "222x"?: {
  "url"?: string;
  "width"?: number;
  "height"?: unknown;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "place_saves_count"?: number;
  "archived_by_me_at"?: unknown;
  "tracking_params"?: string;
  "should_show_shop_feed"?: boolean;
  "is_temporarily_disabled"?: boolean;
  "is_collaborative"?: boolean;
  [key: string]: unknown;
}>;
  "cursor"?: string;
  [key: string]: unknown;
}) | ({
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "boards"?: Array<{
  "id"?: string;
  "url"?: string;
  "description"?: string;
  "follower_count"?: number;
  "pin_count"?: number;
  "name"?: string;
  "image_cover_hd_url"?: string;
  "created_at"?: string;
  [key: string]: unknown;
}>;
  "cursor"?: string;
  [key: string]: unknown;
});

export type GetV1PinterestBoardParams = {
  "url": string;
  "cursor"?: string;
  "trim"?: boolean;
};

export type GetV1PinterestBoardResponse = ({
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "pins"?: Array<{
  "node_id"?: string;
  "is_stale_product"?: boolean;
  "image_signature"?: string;
  "is_eligible_for_related_products"?: boolean;
  "description"?: string;
  "images"?: {
  "orig"?: {
  "width"?: number;
  "height"?: number;
  "url"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "promoted_is_removable"?: boolean;
  "is_promoted"?: boolean;
  "promoter"?: unknown;
  "id"?: string;
  "pin_join"?: {
  "shopping_klp_urls"?: unknown;
  "canonical_pin"?: {
  "id"?: string;
  [key: string]: unknown;
};
  "visual_annotation"?: Array<string>;
  "annotations_with_links"?: {
  "Easter Brunch Outfit"?: {
  "url"?: string;
  "name"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "favorited_by_me"?: boolean;
  "is_repin"?: boolean;
  "board"?: {
  "node_id"?: string;
  "type"?: string;
  "owner"?: {
  "node_id"?: string;
  "is_primary_website_verified"?: boolean;
  "verified_identity"?: {
  [key: string]: unknown;
};
  "image_small_url"?: string;
  "image_medium_url"?: string;
  "username"?: string;
  "full_name"?: string;
  "id"?: string;
  "is_verified_merchant"?: boolean;
  [key: string]: unknown;
};
  "collaborated_by_me"?: boolean;
  "privacy"?: string;
  "is_collaborative"?: boolean;
  "url"?: string;
  "id"?: string;
  "followed_by_me"?: boolean;
  "layout"?: string;
  "name"?: string;
  [key: string]: unknown;
};
  "shopping_flags"?: Array<unknown>;
  "creator_analytics"?: unknown;
  "title"?: string;
  "call_to_action_text"?: unknown;
  "grid_title"?: string;
  "rich_summary"?: unknown;
  "image_crop"?: {
  "min_y"?: number;
  "max_y"?: number;
  [key: string]: unknown;
};
  "type"?: string;
  "sponsorship"?: unknown;
  "story_pin_data_id"?: unknown;
  "insertion_id"?: unknown;
  "collection_pin"?: unknown;
  "should_open_in_stream"?: boolean;
  "campaign_id"?: unknown;
  "access"?: Array<unknown>;
  "debug_info_html"?: unknown;
  "utm_link"?: unknown;
  "reaction_counts"?: {
  [key: string]: unknown;
};
  "embed"?: unknown;
  "unified_user_note"?: string;
  "auto_alt_text"?: unknown;
  "product_pin_data"?: unknown;
  "videos"?: unknown;
  "aggregated_pin_data"?: {
  "node_id"?: string;
  "is_shop_the_look"?: boolean;
  "has_xy_tags"?: boolean;
  "aggregated_stats"?: {
  "saves"?: number;
  "done"?: number;
  [key: string]: unknown;
};
  "id"?: string;
  "did_it_data"?: {
  "type"?: string;
  "videos_count"?: number;
  "user_count"?: number;
  "recommend_scores"?: Array<({
  "score"?: number;
  "count"?: number;
  [key: string]: unknown;
}) | ({
  "score"?: number;
  "count"?: number;
  [key: string]: unknown;
})>;
  "tags"?: Array<unknown>;
  "images_count"?: number;
  "responses_count"?: number;
  "rating"?: number;
  "details_count"?: number;
  "recommended_count"?: number;
  [key: string]: unknown;
};
  "creator_analytics"?: unknown;
  [key: string]: unknown;
};
  "link_domain"?: unknown;
  "is_go_linkless"?: boolean;
  "category"?: string;
  "tracking_params"?: string;
  "product_metadata"?: unknown;
  "is_downstream_promotion"?: boolean;
  "seo_alt_text"?: string;
  "video_status_message"?: unknown;
  "is_eligible_for_pdp"?: boolean;
  "story_pin_data"?: unknown;
  "promoted_lead_form"?: unknown;
  "native_creator"?: {
  "node_id"?: string;
  "is_primary_website_verified"?: boolean;
  "verified_identity"?: {
  [key: string]: unknown;
};
  "image_small_url"?: string;
  "image_medium_url"?: string;
  "username"?: string;
  "full_name"?: string;
  "id"?: string;
  "is_verified_merchant"?: boolean;
  [key: string]: unknown;
};
  "is_oos_product"?: boolean;
  "alt_text"?: unknown;
  "promoted_is_lead_ad"?: boolean;
  "is_native"?: boolean;
  "link_utm_applicable_and_replaced"?: number;
  "domain"?: string;
  "digital_media_source_type"?: unknown;
  "carousel_data"?: unknown;
  "repin_count"?: number;
  "done_by_me"?: boolean;
  "pinner"?: {
  "node_id"?: string;
  "is_primary_website_verified"?: boolean;
  "verified_identity"?: {
  [key: string]: unknown;
};
  "image_small_url"?: string;
  "image_medium_url"?: string;
  "username"?: string;
  "full_name"?: string;
  "id"?: string;
  "is_verified_merchant"?: boolean;
  [key: string]: unknown;
};
  "video_status"?: unknown;
  "is_quick_promotable"?: boolean;
  "favorite_user_count"?: number;
  "is_shoppable"?: boolean;
  "link"?: string;
  "dominant_color"?: string;
  "attribution"?: unknown;
  "has_required_attribution_provider"?: boolean;
  [key: string]: unknown;
}>;
  "cursor"?: string;
  [key: string]: unknown;
}) | ({
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "pins"?: Array<{
  "id"?: string;
  "link"?: string;
  "title"?: string;
  "board"?: {
  "node_id"?: string;
  "followed_by_me"?: boolean;
  "owner"?: {
  "node_id"?: string;
  "image_small_url"?: string;
  "is_primary_website_verified"?: boolean;
  "is_verified_merchant"?: boolean;
  "full_name"?: string;
  "username"?: string;
  "image_medium_url"?: string;
  "id"?: string;
  "verified_identity"?: {
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "privacy"?: string;
  "is_collaborative"?: boolean;
  "url"?: string;
  "layout"?: string;
  "type"?: string;
  "name"?: string;
  "id"?: string;
  "collaborated_by_me"?: boolean;
  [key: string]: unknown;
};
  "unified_user_note"?: string;
  "alt_text"?: string;
  "rich_summary"?: {
  "actions"?: Array<unknown>;
  "products"?: Array<unknown>;
  "apple_touch_icon_link"?: unknown;
  "type_name"?: string;
  "type"?: string;
  "id"?: string;
  "favicon_link"?: string;
  "url"?: string;
  "display_name"?: string;
  "favicon_images"?: {
  "orig"?: string;
  [key: string]: unknown;
};
  "display_description"?: string;
  "apple_touch_icon_images"?: unknown;
  "site_name"?: string;
  [key: string]: unknown;
};
  "reaction_counts"?: {
  [key: string]: unknown;
};
  "pinner"?: {
  "node_id"?: string;
  "image_small_url"?: string;
  "is_primary_website_verified"?: boolean;
  "is_verified_merchant"?: boolean;
  "full_name"?: string;
  "username"?: string;
  "image_medium_url"?: string;
  "id"?: string;
  "verified_identity"?: {
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "description"?: string;
  "domain"?: string;
  [key: string]: unknown;
}>;
  "cursor"?: string;
  [key: string]: unknown;
});

export type GetV1GoogleSearchParams = {
  "query": string;
  "region"?: string;
  "date_posted"?: "last-hour" | "last-day" | "last-week" | "last-month" | "last-year";
  "page"?: number;
};

export type GetV1GoogleSearchResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "results"?: Array<{
  "url"?: string;
  "title"?: string;
  "description"?: string;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};

export type GetV1TwitchProfileParams = {
  "handle": string;
  "cache_max_age"?: "1d" | "3d" | "7d" | "14d" | "30d";
};

export type GetV1TwitchProfileResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "id"?: string;
  "isLive"?: boolean;
  "currentViewersCount"?: number;
  "handle"?: string;
  "stream"?: {
  [key: string]: unknown;
};
  "displayName"?: string;
  "profileImageURL"?: string;
  "bannerImageURL"?: string;
  "description"?: string;
  "followers"?: number;
  "isPartner"?: boolean;
  "recentBroadcasts"?: Array<{
  "id"?: string;
  "title"?: string;
  "previewThumbnailURL"?: string;
  "publishedAt"?: string;
  "viewCount"?: number;
  "lengthSeconds"?: number;
  "animatedPreviewURL"?: string;
  "resourceRestriction"?: unknown;
  "contentTags"?: Array<unknown>;
  "self"?: {
  "isRestricted"?: boolean;
  "viewingHistory"?: unknown;
  "__typename"?: string;
  [key: string]: unknown;
};
  "game"?: {
  "id"?: string;
  "slug"?: string;
  "boxArtURL"?: string;
  "displayName"?: string;
  "name"?: string;
  "__typename"?: string;
  [key: string]: unknown;
};
  "owner"?: {
  "id"?: string;
  "displayName"?: string;
  "login"?: string;
  "profileImageURL"?: string;
  "primaryColorHex"?: string;
  "__typename"?: string;
  [key: string]: unknown;
};
  "__typename"?: string;
  [key: string]: unknown;
}>;
  "allVideos"?: Array<{
  "animatedPreviewURL"?: string;
  "game"?: {
  "boxArtURL"?: string;
  "id"?: string;
  "slug"?: string;
  "displayName"?: string;
  "name"?: string;
  "__typename"?: string;
  [key: string]: unknown;
};
  "id"?: string;
  "lengthSeconds"?: number;
  "owner"?: {
  "displayName"?: string;
  "id"?: string;
  "login"?: string;
  "profileImageURL"?: string;
  "primaryColorHex"?: string;
  "roles"?: {
  "isPartner"?: boolean;
  "__typename"?: string;
  [key: string]: unknown;
};
  "__typename"?: string;
  [key: string]: unknown;
};
  "previewThumbnailURL"?: string;
  "publishedAt"?: string;
  "self"?: {
  "isRestricted"?: boolean;
  "viewingHistory"?: unknown;
  "__typename"?: string;
  [key: string]: unknown;
};
  "title"?: string;
  "viewCount"?: number;
  "resourceRestriction"?: unknown;
  "contentTags"?: Array<unknown>;
  "__typename"?: string;
  [key: string]: unknown;
}>;
  "similarStreamers"?: Array<unknown>;
  [key: string]: unknown;
};

export type GetV1TwitchUserVideosParams = {
  "handle": string;
  "filter_by"?: "HIGHLIGHT" | "ARCHIVE" | "UPLOAD";
  "sort_by"?: "TIME" | "VIEWS";
};

export type GetV1TwitchUserVideosResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "id"?: string;
  "isLive"?: boolean;
  "currentViewersCount"?: number;
  "stream"?: {
  "id"?: string;
  "createdAt"?: string;
  "game"?: {
  "id"?: string;
  "displayName"?: string;
  "__typename"?: string;
  [key: string]: unknown;
};
  "type"?: string;
  "viewersCount"?: number;
  "__typename"?: string;
  "tags"?: Array<{
  "id"?: string;
  "name"?: string;
  "__typename"?: string;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  "handle"?: string;
  "displayName"?: string;
  "profileImageURL"?: string;
  "bannerImageURL"?: string;
  "description"?: string;
  "followers"?: number;
  "x"?: string;
  "instagram"?: string;
  "youtube"?: string;
  "tiktok"?: string;
  "isPartner"?: boolean;
  "allVideos"?: Array<{
  "animatedPreviewURL"?: string;
  "game"?: {
  "boxArtURL"?: string;
  "id"?: string;
  "slug"?: string;
  "displayName"?: string;
  "name"?: string;
  "__typename"?: string;
  [key: string]: unknown;
};
  "id"?: string;
  "lengthSeconds"?: number;
  "owner"?: {
  "displayName"?: string;
  "id"?: string;
  "login"?: string;
  "profileImageURL"?: string;
  "primaryColorHex"?: unknown;
  "roles"?: {
  "isPartner"?: boolean;
  "__typename"?: string;
  [key: string]: unknown;
};
  "__typename"?: string;
  [key: string]: unknown;
};
  "previewThumbnailURL"?: string;
  "publishedAt"?: string;
  "self"?: {
  "isRestricted"?: boolean;
  "viewingHistory"?: unknown;
  "__typename"?: string;
  [key: string]: unknown;
};
  "title"?: string;
  "viewCount"?: number;
  "resourceRestriction"?: unknown;
  "contentTags"?: Array<unknown>;
  "__typename"?: string;
  [key: string]: unknown;
}>;
  "featuredClips"?: Array<({
  "id"?: string;
  "slug"?: string;
  "clipTitle"?: string;
  "clipViewCount"?: number;
  "curator"?: {
  "id"?: string;
  "login"?: string;
  "displayName"?: string;
  "__typename"?: string;
  [key: string]: unknown;
};
  "clipGame"?: {
  "id"?: string;
  "slug"?: string;
  "name"?: string;
  "displayName"?: string;
  "boxArtURL"?: string;
  "__typename"?: string;
  [key: string]: unknown;
};
  "broadcaster"?: {
  "id"?: string;
  "login"?: string;
  "displayName"?: string;
  "profileImageURL"?: string;
  "primaryColorHex"?: unknown;
  "roles"?: {
  "isPartner"?: boolean;
  "__typename"?: string;
  [key: string]: unknown;
};
  "__typename"?: string;
  [key: string]: unknown;
};
  "thumbnailURL"?: string;
  "createdAt"?: string;
  "durationSeconds"?: number;
  "isFeatured"?: boolean;
  "guestStarParticipants"?: {
  "host"?: {
  "id"?: string;
  "login"?: string;
  "displayName"?: string;
  "profileImageURL"?: string;
  "primaryColorHex"?: unknown;
  "description"?: string;
  "__typename"?: string;
  [key: string]: unknown;
};
  "guests"?: Array<unknown>;
  "sessionIdentifier"?: string;
  "__typename"?: string;
  [key: string]: unknown;
};
  "__typename"?: string;
  [key: string]: unknown;
}) | ({
  "id"?: string;
  "slug"?: string;
  "clipTitle"?: string;
  "clipViewCount"?: number;
  "curator"?: {
  "id"?: string;
  "login"?: string;
  "displayName"?: string;
  "__typename"?: string;
  [key: string]: unknown;
};
  "clipGame"?: {
  "id"?: string;
  "slug"?: string;
  "name"?: string;
  "displayName"?: string;
  "boxArtURL"?: string;
  "__typename"?: string;
  [key: string]: unknown;
};
  "broadcaster"?: {
  "id"?: string;
  "login"?: string;
  "displayName"?: string;
  "profileImageURL"?: string;
  "primaryColorHex"?: unknown;
  "roles"?: {
  "isPartner"?: boolean;
  "__typename"?: string;
  [key: string]: unknown;
};
  "__typename"?: string;
  [key: string]: unknown;
};
  "thumbnailURL"?: string;
  "createdAt"?: string;
  "durationSeconds"?: number;
  "isFeatured"?: boolean;
  "guestStarParticipants"?: unknown;
  "__typename"?: string;
  [key: string]: unknown;
})>;
  "similarStreamers"?: Array<{
  "id"?: string;
  "displayName"?: string;
  "login"?: string;
  "primaryColorHex"?: string;
  "profileImageURL"?: string;
  "stream"?: unknown;
  "__typename"?: string;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};

export type GetV1TwitchUserScheduleParams = {
  "handle": string;
};

export type GetV1TwitchUserScheduleResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "id"?: string;
  "primaryColorHex"?: unknown;
  "lastBroadcast"?: {
  "id"?: string;
  "startedAt"?: string;
  "__typename"?: string;
  [key: string]: unknown;
};
  "broadcastSettings"?: {
  "id"?: string;
  "title"?: string;
  "__typename"?: string;
  [key: string]: unknown;
};
  "stream"?: {
  "id"?: string;
  "createdAt"?: string;
  "viewersCount"?: number;
  "previewImageURL"?: string;
  "verticalPreviewImageURL"?: string;
  "height"?: number;
  "width"?: number;
  "isDualFormat"?: boolean;
  "game"?: {
  "id"?: string;
  "slug"?: string;
  "name"?: string;
  "__typename"?: string;
  [key: string]: unknown;
};
  "__typename"?: string;
  [key: string]: unknown;
};
  "videos"?: {
  "edges"?: Array<{
  "node"?: {
  "id"?: string;
  "title"?: string;
  "createdAt"?: string;
  "lengthSeconds"?: number;
  "viewCount"?: number;
  "previewThumbnailURL"?: string;
  "game"?: {
  "id"?: string;
  "slug"?: string;
  "name"?: string;
  "__typename"?: string;
  [key: string]: unknown;
};
  "__typename"?: string;
  [key: string]: unknown;
};
  "__typename"?: string;
  [key: string]: unknown;
}>;
  "__typename"?: string;
  [key: string]: unknown;
};
  "channel"?: {
  "id"?: string;
  "schedule"?: {
  "id"?: string;
  "nextSegment"?: {
  "id"?: string;
  "startAt"?: string;
  "__typename"?: string;
  [key: string]: unknown;
};
  "interruption"?: unknown;
  "segments"?: Array<{
  "id"?: string;
  "baseSegmentID"?: string;
  "title"?: string;
  "startAt"?: string;
  "endAt"?: string;
  "isCancelled"?: boolean;
  "cancelledUntil"?: unknown;
  "hasReminder"?: boolean;
  "repeatEndsAfterCount"?: unknown;
  "categories"?: Array<unknown>;
  "__typename"?: string;
  [key: string]: unknown;
}>;
  "__typename"?: string;
  [key: string]: unknown;
};
  "__typename"?: string;
  [key: string]: unknown;
};
  "__typename"?: string;
  [key: string]: unknown;
};

export type GetV1TwitchClipParams = {
  "url": string;
  "cache_max_age"?: "1d" | "3d" | "7d" | "14d" | "30d";
};

export type GetV1TwitchClipResponse = Array<({
  "data"?: {
  "clip"?: {
  "id"?: string;
  "slug"?: string;
  "url"?: string;
  "embedURL"?: string;
  "title"?: string;
  "viewCount"?: number;
  "language"?: string;
  "isFeatured"?: boolean;
  "assets"?: Array<{
  "id"?: string;
  "aspectRatio"?: number;
  "type"?: string;
  "createdAt"?: string;
  "creationState"?: string;
  "curator"?: {
  "id"?: string;
  "login"?: string;
  "displayName"?: string;
  "profileImageURL"?: string;
  "__typename"?: string;
  [key: string]: unknown;
};
  "thumbnailURL"?: string;
  "videoQualities"?: Array<{
  "frameRate"?: number;
  "quality"?: string;
  "sourceURL"?: string;
  "__typename"?: string;
  [key: string]: unknown;
}>;
  "portraitMetadata"?: unknown;
  "__typename"?: string;
  [key: string]: unknown;
}>;
  "curator"?: {
  "id"?: string;
  "login"?: string;
  "displayName"?: string;
  "profileImageURL"?: string;
  "__typename"?: string;
  [key: string]: unknown;
};
  "game"?: {
  "id"?: string;
  "name"?: string;
  "boxArtURL"?: string;
  "displayName"?: string;
  "slug"?: string;
  "__typename"?: string;
  [key: string]: unknown;
};
  "broadcast"?: {
  "id"?: string;
  "title"?: unknown;
  "__typename"?: string;
  [key: string]: unknown;
};
  "broadcaster"?: {
  "id"?: string;
  "login"?: string;
  "displayName"?: string;
  "primaryColorHex"?: string;
  "isPartner"?: boolean;
  "profileImageURL"?: string;
  "followers"?: {
  "totalCount"?: number;
  "__typename"?: string;
  [key: string]: unknown;
};
  "stream"?: unknown;
  "lastBroadcast"?: {
  "id"?: string;
  "startedAt"?: string;
  "__typename"?: string;
  [key: string]: unknown;
};
  "self"?: unknown;
  "__typename"?: string;
  [key: string]: unknown;
};
  "thumbnailURL"?: string;
  "createdAt"?: string;
  "isPublished"?: boolean;
  "durationSeconds"?: number;
  "champBadge"?: unknown;
  "playbackAccessToken"?: {
  "signature"?: string;
  "value"?: string;
  "__typename"?: string;
  [key: string]: unknown;
};
  "video"?: unknown;
  "videoOffsetSeconds"?: unknown;
  "videoQualities"?: Array<{
  "sourceURL"?: string;
  "__typename"?: string;
  [key: string]: unknown;
}>;
  "isViewerEditRestricted"?: boolean;
  "suggestedCropping"?: unknown;
  "__typename"?: string;
  "videoURL"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "extensions"?: {
  "durationMilliseconds"?: number;
  "operationName"?: string;
  "requestID"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
}) | ({
  "data"?: {
  "user"?: {
  "id"?: string;
  "clips"?: {
  "pageInfo"?: {
  "hasNextPage"?: boolean;
  "__typename"?: string;
  [key: string]: unknown;
};
  "edges"?: Array<({
  "cursor"?: unknown;
  "node"?: {
  "id"?: string;
  "slug"?: string;
  "url"?: string;
  "embedURL"?: string;
  "title"?: string;
  "viewCount"?: number;
  "language"?: string;
  "curator"?: {
  "id"?: string;
  "login"?: string;
  "displayName"?: string;
  "__typename"?: string;
  [key: string]: unknown;
};
  "game"?: {
  "id"?: string;
  "slug"?: string;
  "name"?: string;
  "boxArtURL"?: string;
  "__typename"?: string;
  [key: string]: unknown;
};
  "broadcaster"?: {
  "id"?: string;
  "login"?: string;
  "displayName"?: string;
  "profileImageURL"?: string;
  "primaryColorHex"?: string;
  "roles"?: {
  "isPartner"?: boolean;
  "__typename"?: string;
  [key: string]: unknown;
};
  "__typename"?: string;
  [key: string]: unknown;
};
  "thumbnailURL"?: string;
  "createdAt"?: string;
  "durationSeconds"?: number;
  "champBadge"?: unknown;
  "isFeatured"?: boolean;
  "guestStarParticipants"?: unknown;
  "__typename"?: string;
  [key: string]: unknown;
};
  "__typename"?: string;
  [key: string]: unknown;
}) | ({
  "cursor"?: unknown;
  "node"?: {
  "id"?: string;
  "slug"?: string;
  "url"?: string;
  "embedURL"?: string;
  "title"?: string;
  "viewCount"?: number;
  "language"?: string;
  "curator"?: {
  "id"?: string;
  "login"?: string;
  "displayName"?: string;
  "__typename"?: string;
  [key: string]: unknown;
};
  "game"?: {
  "id"?: string;
  "slug"?: string;
  "name"?: string;
  "boxArtURL"?: string;
  "__typename"?: string;
  [key: string]: unknown;
};
  "broadcaster"?: {
  "id"?: string;
  "login"?: string;
  "displayName"?: string;
  "profileImageURL"?: string;
  "primaryColorHex"?: string;
  "roles"?: {
  "isPartner"?: boolean;
  "__typename"?: string;
  [key: string]: unknown;
};
  "__typename"?: string;
  [key: string]: unknown;
};
  "thumbnailURL"?: string;
  "createdAt"?: string;
  "durationSeconds"?: number;
  "champBadge"?: unknown;
  "isFeatured"?: boolean;
  "guestStarParticipants"?: {
  "guests"?: Array<unknown>;
  "sessionIdentifier"?: string;
  "__typename"?: string;
  [key: string]: unknown;
};
  "__typename"?: string;
  [key: string]: unknown;
};
  "__typename"?: string;
  [key: string]: unknown;
}) | ({
  "cursor"?: unknown;
  "node"?: {
  "id"?: string;
  "slug"?: string;
  "url"?: string;
  "embedURL"?: string;
  "title"?: string;
  "viewCount"?: number;
  "language"?: string;
  "curator"?: unknown;
  "game"?: {
  "id"?: string;
  "slug"?: string;
  "name"?: string;
  "boxArtURL"?: string;
  "__typename"?: string;
  [key: string]: unknown;
};
  "broadcaster"?: {
  "id"?: string;
  "login"?: string;
  "displayName"?: string;
  "profileImageURL"?: string;
  "primaryColorHex"?: string;
  "roles"?: {
  "isPartner"?: boolean;
  "__typename"?: string;
  [key: string]: unknown;
};
  "__typename"?: string;
  [key: string]: unknown;
};
  "thumbnailURL"?: string;
  "createdAt"?: string;
  "durationSeconds"?: number;
  "champBadge"?: unknown;
  "isFeatured"?: boolean;
  "guestStarParticipants"?: unknown;
  "__typename"?: string;
  [key: string]: unknown;
};
  "__typename"?: string;
  [key: string]: unknown;
}) | ({
  "cursor"?: string;
  "node"?: {
  "id"?: string;
  "slug"?: string;
  "url"?: string;
  "embedURL"?: string;
  "title"?: string;
  "viewCount"?: number;
  "language"?: string;
  "curator"?: {
  "id"?: string;
  "login"?: string;
  "displayName"?: string;
  "__typename"?: string;
  [key: string]: unknown;
};
  "game"?: {
  "id"?: string;
  "slug"?: string;
  "name"?: string;
  "boxArtURL"?: string;
  "__typename"?: string;
  [key: string]: unknown;
};
  "broadcaster"?: {
  "id"?: string;
  "login"?: string;
  "displayName"?: string;
  "profileImageURL"?: string;
  "primaryColorHex"?: string;
  "roles"?: {
  "isPartner"?: boolean;
  "__typename"?: string;
  [key: string]: unknown;
};
  "__typename"?: string;
  [key: string]: unknown;
};
  "thumbnailURL"?: string;
  "createdAt"?: string;
  "durationSeconds"?: number;
  "champBadge"?: unknown;
  "isFeatured"?: boolean;
  "guestStarParticipants"?: unknown;
  "__typename"?: string;
  [key: string]: unknown;
};
  "__typename"?: string;
  [key: string]: unknown;
})>;
  "__typename"?: string;
  [key: string]: unknown;
};
  "__typename"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "extensions"?: {
  "durationMilliseconds"?: number;
  "operationName"?: string;
  "requestID"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
}) | ({
  "data"?: {
  "user"?: unknown;
  [key: string]: unknown;
};
  "extensions"?: {
  "durationMilliseconds"?: number;
  "operationName"?: string;
  "requestID"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
})>;

export type GetV1AppleMusicArtistParams = {
  "id"?: string;
  "url"?: string;
};

export type GetV1AppleMusicArtistResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "data"?: {
  "id"?: string;
  "kind"?: string;
  "name"?: string;
  "url"?: string;
  "artwork"?: {
  "url"?: string;
  "width"?: number;
  "height"?: number;
  [key: string]: unknown;
};
  "editorial_notes"?: string;
  "top_songs"?: Array<{
  "id"?: string;
  "kind"?: string;
  "title"?: string;
  "artist_name"?: string;
  "url"?: string;
  "duration_ms"?: number;
  [key: string]: unknown;
}>;
  "albums"?: Array<{
  "id"?: string;
  "kind"?: string;
  "title"?: string;
  "subtitle"?: string;
  "track_count"?: number;
  "url"?: string;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  [key: string]: unknown;
};

export type GetV1AppleMusicAlbumParams = {
  "id"?: string;
  "url"?: string;
};

export type GetV1AppleMusicAlbumResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "data"?: {
  "id"?: string;
  "kind"?: string;
  "title"?: string;
  "artist_name"?: string;
  "artist_url"?: string;
  "url"?: string;
  "track_count"?: number;
  "release_info"?: string;
  "tracks"?: Array<{
  "id"?: string;
  "kind"?: string;
  "title"?: string;
  "duration_ms"?: number;
  "track_number"?: number;
  "album_id"?: string;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  [key: string]: unknown;
};

export type GetV1AppleMusicTrackParams = {
  "id"?: string;
  "url"?: string;
};

export type GetV1AppleMusicTrackResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "data"?: {
  "id"?: string;
  "kind"?: string;
  "title"?: string;
  "album"?: unknown;
  "url"?: string;
  "duration_ms"?: number;
  "track_number"?: number;
  "artist_name"?: unknown;
  "explicit"?: boolean;
  [key: string]: unknown;
};
  [key: string]: unknown;
};

export type GetV1AppleMusicSearchParams = {
  "query": string;
  "type"?: string;
};

export type GetV1AppleMusicSearchResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "data"?: {
  "query"?: string;
  "type"?: string;
  "results"?: Array<{
  "id"?: string;
  "kind"?: string;
  "title"?: string;
  "artist_name"?: string;
  "url"?: string;
  "duration_ms"?: number;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  [key: string]: unknown;
};

export type GetV1SpotifyArtistParams = {
  "id"?: string;
  "url"?: string;
};

export type GetV1SpotifyArtistResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "__typename"?: string;
  "discography"?: {
  "albums"?: Array<{
  "copyright"?: Array<{
  "text"?: string;
  "type"?: string;
  [key: string]: unknown;
}>;
  "coverArt"?: {
  "sources"?: Array<{
  "height"?: number;
  "url"?: string;
  "width"?: number;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  "date"?: {
  "day"?: number;
  "month"?: number;
  "precision"?: string;
  "year"?: number;
  [key: string]: unknown;
};
  "id"?: string;
  "label"?: string;
  "name"?: string;
  "playability"?: {
  "playable"?: boolean;
  "reason"?: string;
  [key: string]: unknown;
};
  "sharingInfo"?: {
  "shareId"?: string;
  "shareUrl"?: string;
  [key: string]: unknown;
};
  "tracks"?: {
  "totalCount"?: number;
  [key: string]: unknown;
};
  "type"?: string;
  "uri"?: string;
  [key: string]: unknown;
}>;
  "compilations"?: Array<unknown>;
  "latest"?: {
  "copyright"?: Array<{
  "text"?: string;
  "type"?: string;
  [key: string]: unknown;
}>;
  "coverArt"?: {
  "sources"?: Array<{
  "height"?: number;
  "url"?: string;
  "width"?: number;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  "date"?: {
  "day"?: number;
  "month"?: number;
  "precision"?: string;
  "year"?: number;
  [key: string]: unknown;
};
  "id"?: string;
  "label"?: string;
  "name"?: string;
  "playability"?: {
  "playable"?: boolean;
  "reason"?: string;
  [key: string]: unknown;
};
  "sharingInfo"?: {
  "shareId"?: string;
  "shareUrl"?: string;
  [key: string]: unknown;
};
  "tracks"?: {
  "totalCount"?: number;
  [key: string]: unknown;
};
  "type"?: string;
  "uri"?: string;
  [key: string]: unknown;
};
  "popularReleasesAlbums"?: Array<{
  "copyright"?: Array<{
  "text"?: string;
  "type"?: string;
  [key: string]: unknown;
}>;
  "coverArt"?: {
  "sources"?: Array<{
  "height"?: number;
  "url"?: string;
  "width"?: number;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  "date"?: {
  "day"?: number;
  "month"?: number;
  "precision"?: string;
  "year"?: number;
  [key: string]: unknown;
};
  "id"?: string;
  "label"?: string;
  "name"?: string;
  "playability"?: {
  "playable"?: boolean;
  "reason"?: string;
  [key: string]: unknown;
};
  "sharingInfo"?: {
  "shareId"?: string;
  "shareUrl"?: string;
  [key: string]: unknown;
};
  "tracks"?: {
  "totalCount"?: number;
  [key: string]: unknown;
};
  "type"?: string;
  "uri"?: string;
  [key: string]: unknown;
}>;
  "singles"?: Array<{
  "copyright"?: Array<{
  "text"?: string;
  "type"?: string;
  [key: string]: unknown;
}>;
  "coverArt"?: {
  "sources"?: Array<{
  "height"?: number;
  "url"?: string;
  "width"?: number;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  "date"?: {
  "day"?: number;
  "month"?: number;
  "precision"?: string;
  "year"?: number;
  [key: string]: unknown;
};
  "id"?: string;
  "label"?: string;
  "name"?: string;
  "playability"?: {
  "playable"?: boolean;
  "reason"?: string;
  [key: string]: unknown;
};
  "sharingInfo"?: {
  "shareId"?: string;
  "shareUrl"?: string;
  [key: string]: unknown;
};
  "tracks"?: {
  "totalCount"?: number;
  [key: string]: unknown;
};
  "type"?: string;
  "uri"?: string;
  [key: string]: unknown;
}>;
  "topTracks"?: Array<{
  "track"?: {
  "albumOfTrack"?: {
  "coverArt"?: {
  "sources"?: Array<{
  "url"?: string;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  "uri"?: string;
  [key: string]: unknown;
};
  "artists"?: Array<{
  "profile"?: {
  "name"?: string;
  [key: string]: unknown;
};
  "uri"?: string;
  [key: string]: unknown;
}>;
  "associationsV3"?: {
  "videoAssociations"?: {
  "totalCount"?: number;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "contentRating"?: {
  "label"?: string;
  [key: string]: unknown;
};
  "discNumber"?: number;
  "duration"?: {
  "totalMilliseconds"?: number;
  [key: string]: unknown;
};
  "id"?: string;
  "name"?: string;
  "playability"?: {
  "playable"?: boolean;
  "reason"?: string;
  [key: string]: unknown;
};
  "playcount"?: number;
  "uri"?: string;
  "popularity"?: number;
  [key: string]: unknown;
};
  "uid"?: string;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  "goods"?: {
  "concerts"?: Array<{
  "__typename"?: string;
  "festival"?: boolean;
  "location"?: {
  "city"?: string;
  "name"?: string;
  [key: string]: unknown;
};
  "startDateIsoString"?: string;
  "title"?: string;
  "uri"?: string;
  [key: string]: unknown;
}>;
  "merch"?: Array<unknown>;
  [key: string]: unknown;
};
  "headerImage"?: {
  "__typename"?: string;
  "sources"?: Array<{
  "maxHeight"?: number;
  "maxWidth"?: number;
  "url"?: string;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  "id"?: string;
  "onPlatformReputationTrait"?: {
  "verification"?: {
  "isRegistered"?: boolean;
  "isVerified"?: boolean;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "preRelease"?: unknown;
  "profile"?: {
  "biography"?: {
  "text"?: string;
  "type"?: string;
  [key: string]: unknown;
};
  "externalLinks"?: Array<{
  "name"?: string;
  "url"?: string;
  [key: string]: unknown;
}>;
  "name"?: string;
  "pinnedItem"?: {
  "backgroundImageV2"?: {
  "__typename"?: string;
  "sources"?: Array<{
  "url"?: string;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  "comment"?: string;
  "itemV2"?: {
  "__typename"?: string;
  "data"?: {
  "__typename"?: string;
  "coverArt"?: {
  "sources"?: Array<{
  "height"?: number;
  "url"?: string;
  "width"?: number;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  "name"?: string;
  "preReleaseEndDateTime"?: {
  "isoString"?: string;
  [key: string]: unknown;
};
  "type"?: string;
  "uri"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "subtitle"?: string;
  "thumbnailImage"?: {
  "sources"?: Array<{
  "url"?: string;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  "title"?: string;
  "type"?: string;
  "uri"?: string;
  [key: string]: unknown;
};
  "playlistsV2"?: Array<{
  "__typename"?: string;
  "description"?: string;
  "images"?: Array<{
  "sources"?: Array<{
  "height"?: unknown;
  "url"?: string;
  "width"?: unknown;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
}>;
  "name"?: string;
  "ownerV2"?: {
  "__typename"?: string;
  "name"?: string;
  [key: string]: unknown;
};
  "uri"?: string;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  "relatedContent"?: {
  "appearsOn"?: Array<{
  "artists"?: Array<{
  "profile"?: {
  "name"?: string;
  [key: string]: unknown;
};
  "uri"?: string;
  [key: string]: unknown;
}>;
  "coverArt"?: {
  "sources"?: Array<{
  "height"?: number;
  "url"?: string;
  "width"?: number;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  "date"?: {
  "year"?: number;
  [key: string]: unknown;
};
  "id"?: string;
  "name"?: string;
  "sharingInfo"?: {
  "shareId"?: string;
  "shareUrl"?: string;
  [key: string]: unknown;
};
  "type"?: string;
  "uri"?: string;
  [key: string]: unknown;
}>;
  "discoveredOnV2"?: Array<({
  "__typename"?: string;
  [key: string]: unknown;
}) | ({
  "__typename"?: string;
  "description"?: string;
  "id"?: string;
  "images"?: Array<{
  "sources"?: Array<{
  "height"?: unknown;
  "url"?: string;
  "width"?: unknown;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
}>;
  "name"?: string;
  "ownerV2"?: {
  "__typename"?: string;
  "name"?: string;
  [key: string]: unknown;
};
  "uri"?: string;
  [key: string]: unknown;
}) | ({
  "__typename"?: string;
  "description"?: string;
  "id"?: string;
  "images"?: Array<{
  "sources"?: Array<{
  "height"?: number;
  "url"?: string;
  "width"?: number;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
}>;
  "name"?: string;
  "ownerV2"?: {
  "__typename"?: string;
  "name"?: string;
  [key: string]: unknown;
};
  "uri"?: string;
  [key: string]: unknown;
})>;
  "featuringV2"?: Array<{
  "__typename"?: string;
  "description"?: string;
  "id"?: string;
  "images"?: Array<{
  "sources"?: Array<{
  "height"?: unknown;
  "url"?: string;
  "width"?: unknown;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
}>;
  "name"?: string;
  "ownerV2"?: {
  "__typename"?: string;
  "name"?: string;
  [key: string]: unknown;
};
  "uri"?: string;
  [key: string]: unknown;
}>;
  "relatedArtists"?: Array<{
  "id"?: string;
  "profile"?: {
  "name"?: string;
  [key: string]: unknown;
};
  "uri"?: string;
  "visuals"?: {
  "avatarImage"?: {
  "sources"?: Array<{
  "height"?: number;
  "url"?: string;
  "width"?: number;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  "relatedMusicVideos"?: Array<unknown>;
  "saved"?: boolean;
  "sharingInfo"?: {
  "shareId"?: string;
  "shareUrl"?: string;
  [key: string]: unknown;
};
  "stats"?: {
  "followers"?: number;
  "monthlyListeners"?: number;
  "topCities"?: Array<{
  "city"?: string;
  "country"?: string;
  "numberOfListeners"?: number;
  "region"?: string;
  [key: string]: unknown;
}>;
  "worldRank"?: number;
  [key: string]: unknown;
};
  "unmappedMusicVideos"?: Array<unknown>;
  "uri"?: string;
  "watchFeedEntrypoint"?: unknown;
  "popularity"?: number;
  [key: string]: unknown;
};

export type GetV1SpotifyTrackParams = {
  "id"?: string;
  "url"?: string;
};

export type GetV1SpotifyTrackResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "popularity"?: number;
  "__typename"?: string;
  "associationsV3"?: {
  "audioAssociations"?: Array<unknown>;
  "videoAssociations"?: {
  "totalCount"?: number;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "contentRating"?: {
  "label"?: string;
  [key: string]: unknown;
};
  "duration"?: {
  "totalMilliseconds"?: number;
  [key: string]: unknown;
};
  "id"?: string;
  "mediaType"?: string;
  "name"?: string;
  "playability"?: {
  "playable"?: boolean;
  "reason"?: string;
  [key: string]: unknown;
};
  "playcount"?: number;
  "saved"?: boolean;
  "sharingInfo"?: {
  "shareId"?: string;
  "shareUrl"?: string;
  [key: string]: unknown;
};
  "trackNumber"?: number;
  "uri"?: string;
  "albumOfTrack"?: {
  "copyright"?: Array<{
  "text"?: string;
  "type"?: string;
  [key: string]: unknown;
}>;
  "courtesyLine"?: string;
  "id"?: string;
  "date"?: {
  "isoString"?: string;
  "precision"?: string;
  "year"?: number;
  [key: string]: unknown;
};
  "name"?: string;
  "playability"?: {
  "playable"?: boolean;
  [key: string]: unknown;
};
  "sharingInfo"?: {
  "shareId"?: string;
  "shareUrl"?: string;
  [key: string]: unknown;
};
  "tracks"?: Array<{
  "track"?: {
  "trackNumber"?: number;
  "uri"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
}>;
  "type"?: string;
  "uri"?: string;
  "coverArt"?: {
  "extractedColors"?: {
  "colorRaw"?: {
  "hex"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "sources"?: Array<{
  "height"?: number;
  "url"?: string;
  "width"?: number;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "firstArtist"?: Array<{
  "discography"?: {
  "albums"?: Array<{
  "date"?: {
  "isoString"?: string;
  "precision"?: string;
  "year"?: number;
  [key: string]: unknown;
};
  "name"?: string;
  "playability"?: {
  "playable"?: boolean;
  [key: string]: unknown;
};
  "sharingInfo"?: {
  "shareId"?: string;
  "shareUrl"?: string;
  [key: string]: unknown;
};
  "tracks"?: Array<{
  "track"?: {
  "trackNumber"?: number;
  "uri"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
}>;
  "type"?: string;
  "uri"?: string;
  "coverArt"?: {
  "extractedColors"?: {
  "colorRaw"?: {
  "hex"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "sources"?: Array<{
  "height"?: number;
  "url"?: string;
  "width"?: number;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  [key: string]: unknown;
}>;
  "popularReleasesAlbums"?: Array<{
  "date"?: {
  "isoString"?: string;
  "precision"?: string;
  "year"?: number;
  [key: string]: unknown;
};
  "name"?: string;
  "playability"?: {
  "playable"?: boolean;
  [key: string]: unknown;
};
  "sharingInfo"?: {
  "shareId"?: string;
  "shareUrl"?: string;
  [key: string]: unknown;
};
  "tracks"?: Array<{
  "track"?: {
  "trackNumber"?: number;
  "uri"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
}>;
  "type"?: string;
  "uri"?: string;
  "coverArt"?: {
  "extractedColors"?: {
  "colorRaw"?: {
  "hex"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "sources"?: Array<{
  "height"?: number;
  "url"?: string;
  "width"?: number;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  [key: string]: unknown;
}>;
  "singles"?: Array<{
  "date"?: {
  "isoString"?: string;
  "precision"?: string;
  "year"?: number;
  [key: string]: unknown;
};
  "name"?: string;
  "playability"?: {
  "playable"?: boolean;
  [key: string]: unknown;
};
  "sharingInfo"?: {
  "shareId"?: string;
  "shareUrl"?: string;
  [key: string]: unknown;
};
  "tracks"?: Array<{
  "track"?: {
  "trackNumber"?: number;
  "uri"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
}>;
  "type"?: string;
  "uri"?: string;
  "coverArt"?: {
  "extractedColors"?: {
  "colorRaw"?: {
  "hex"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "sources"?: Array<{
  "height"?: number;
  "url"?: string;
  "width"?: number;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  [key: string]: unknown;
}>;
  "topTracks"?: Array<{
  "track"?: {
  "albumOfTrack"?: {
  "name"?: string;
  "uri"?: string;
  "coverArt"?: {
  "extractedColors"?: {
  "colorRaw"?: {
  "hex"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "sources"?: Array<{
  "height"?: number;
  "url"?: string;
  "width"?: number;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "artists"?: Array<{
  "profile"?: {
  "name"?: string;
  [key: string]: unknown;
};
  "uri"?: string;
  [key: string]: unknown;
}>;
  "associationsV3"?: {
  "audioAssociations"?: Array<unknown>;
  "videoAssociations"?: {
  "totalCount"?: number;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "contentRating"?: {
  "label"?: string;
  [key: string]: unknown;
};
  "duration"?: {
  "totalMilliseconds"?: number;
  [key: string]: unknown;
};
  "id"?: string;
  "name"?: string;
  "playability"?: {
  "playable"?: boolean;
  [key: string]: unknown;
};
  "playcount"?: number;
  "previews"?: {
  "audioPreviews"?: Array<{
  "url"?: string;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  "uri"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  "id"?: string;
  "profile"?: {
  "name"?: string;
  [key: string]: unknown;
};
  "relatedContent"?: {
  "relatedArtists"?: Array<{
  "id"?: string;
  "profile"?: {
  "name"?: string;
  [key: string]: unknown;
};
  "uri"?: string;
  "visuals"?: {
  "avatarImage"?: {
  "sources"?: Array<{
  "height"?: number;
  "url"?: string;
  "width"?: number;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  "uri"?: string;
  "visuals"?: {
  "avatarImage"?: {
  "sources"?: Array<{
  "height"?: number;
  "url"?: string;
  "width"?: number;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  [key: string]: unknown;
}>;
  "otherArtists"?: Array<{
  "discography"?: {
  "popularReleasesAlbums"?: Array<{
  "coverArt"?: {
  "extractedColors"?: {
  "colorRaw"?: {
  "hex"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "sources"?: Array<{
  "height"?: number;
  "url"?: string;
  "width"?: number;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  "date"?: {
  "isoString"?: string;
  "precision"?: string;
  "year"?: number;
  [key: string]: unknown;
};
  "name"?: string;
  "playability"?: {
  "playable"?: boolean;
  [key: string]: unknown;
};
  "sharingInfo"?: {
  "shareId"?: string;
  "shareUrl"?: string;
  [key: string]: unknown;
};
  "tracks"?: Array<{
  "track"?: {
  "trackNumber"?: number;
  "uri"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
}>;
  "type"?: string;
  "uri"?: string;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  "id"?: string;
  "profile"?: {
  "name"?: string;
  [key: string]: unknown;
};
  "uri"?: string;
  "visuals"?: {
  "avatarImage"?: {
  "sources"?: Array<{
  "height"?: number;
  "url"?: string;
  "width"?: number;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};

export type GetV1SpotifyAlbumParams = {
  "id"?: string;
  "url"?: string;
};

export type GetV1SpotifyAlbumResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "popularity"?: number;
  "id"?: string;
  "uri"?: string;
  "__typename"?: string;
  "copyright"?: Array<{
  "text"?: string;
  "type"?: string;
  [key: string]: unknown;
}>;
  "courtesyLine"?: string;
  "date"?: {
  "isoString"?: string;
  "precision"?: string;
  [key: string]: unknown;
};
  "isPreRelease"?: boolean;
  "label"?: string;
  "name"?: string;
  "playability"?: {
  "playable"?: boolean;
  "reason"?: string;
  [key: string]: unknown;
};
  "preReleaseEndDateTime"?: unknown;
  "saved"?: boolean;
  "sharingInfo"?: {
  "shareId"?: string;
  "shareUrl"?: string;
  [key: string]: unknown;
};
  "tracksV2"?: Array<{
  "track"?: {
  "artists"?: Array<{
  "profile"?: {
  "name"?: string;
  [key: string]: unknown;
};
  "uri"?: string;
  [key: string]: unknown;
}>;
  "associationsV3"?: {
  "videoAssociations"?: {
  "totalCount"?: number;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "contentRating"?: {
  "label"?: string;
  [key: string]: unknown;
};
  "discNumber"?: number;
  "duration"?: {
  "totalMilliseconds"?: number;
  [key: string]: unknown;
};
  "name"?: string;
  "playability"?: {
  "playable"?: boolean;
  [key: string]: unknown;
};
  "playcount"?: number;
  "relinkingInformation"?: unknown;
  "saved"?: boolean;
  "trackNumber"?: number;
  "uri"?: string;
  [key: string]: unknown;
};
  "uid"?: string;
  [key: string]: unknown;
}>;
  "type"?: string;
  "visualIdentity"?: {
  "squareCoverImage"?: {
  "__typename"?: string;
  "extractedColorSet"?: {
  "encoreBaseSetTextColor"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "highContrast"?: {
  "backgroundBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "backgroundTintedBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textBrightAccent"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textSubdued"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "higherContrast"?: {
  "backgroundBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "backgroundTintedBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textBrightAccent"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textSubdued"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "minContrast"?: {
  "backgroundBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "backgroundTintedBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textBrightAccent"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textSubdued"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "watchFeedEntrypoint"?: unknown;
  "artists"?: Array<{
  "id"?: string;
  "profile"?: {
  "name"?: string;
  [key: string]: unknown;
};
  "sharingInfo"?: {
  "shareUrl"?: string;
  [key: string]: unknown;
};
  "uri"?: string;
  "visuals"?: {
  "avatarImage"?: {
  "sources"?: Array<{
  "height"?: number;
  "url"?: string;
  "width"?: number;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  [key: string]: unknown;
}>;
  "coverArt"?: {
  "extractedColors"?: {
  "colorDark"?: {
  "hex"?: string;
  [key: string]: unknown;
};
  "colorLight"?: {
  "hex"?: string;
  [key: string]: unknown;
};
  "colorRaw"?: {
  "hex"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "sources"?: Array<{
  "height"?: number;
  "url"?: string;
  "width"?: number;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  "discs"?: Array<{
  "number"?: number;
  "tracks"?: {
  "totalCount"?: number;
  [key: string]: unknown;
};
  [key: string]: unknown;
}>;
  "releases"?: Array<unknown>;
  "moreAlbumsByArtist"?: Array<{
  "discography"?: {
  "popularReleasesAlbums"?: Array<{
  "coverArt"?: {
  "sources"?: Array<{
  "height"?: number;
  "url"?: string;
  "width"?: number;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  "date"?: {
  "year"?: number;
  [key: string]: unknown;
};
  "id"?: string;
  "name"?: string;
  "playability"?: {
  "playable"?: boolean;
  "reason"?: string;
  [key: string]: unknown;
};
  "sharingInfo"?: {
  "shareId"?: string;
  "shareUrl"?: string;
  [key: string]: unknown;
};
  "type"?: string;
  "uri"?: string;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};

export type GetV1SpotifyPlaylistParams = {
  "id"?: string;
  "url"?: string;
  "cursor"?: string;
};

export type GetV1SpotifyPlaylistResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "id"?: string;
  "uri"?: string;
  "__typename"?: string;
  "description"?: string;
  "followers"?: number;
  "images"?: Array<{
  "sources"?: Array<{
  "height"?: unknown;
  "url"?: string;
  "width"?: unknown;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
}>;
  "name"?: string;
  "ownerV2"?: {
  "__typename"?: string;
  "name"?: string;
  "uri"?: string;
  "username"?: string;
  [key: string]: unknown;
};
  "tracks"?: Array<{
  "id"?: string;
  "uri"?: string;
  "name"?: string;
  "albumOfTrack"?: {
  "name"?: string;
  "uri"?: string;
  [key: string]: unknown;
};
  "artists"?: Array<{
  "profile"?: {
  "name"?: string;
  [key: string]: unknown;
};
  "uri"?: string;
  [key: string]: unknown;
}>;
  "duration"?: {
  "totalMilliseconds"?: number;
  [key: string]: unknown;
};
  "playcount"?: number;
  [key: string]: unknown;
}>;
  "cursor"?: number;
  "totalCount"?: number;
  [key: string]: unknown;
};

export type GetV1SpotifySearchParams = {
  "query": string;
};

export type GetV1SpotifySearchResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "albumsV2"?: Array<{
  "id"?: string;
  "__typename"?: string;
  "artists"?: Array<{
  "profile"?: {
  "name"?: string;
  [key: string]: unknown;
};
  "uri"?: string;
  [key: string]: unknown;
}>;
  "coverArt"?: {
  "extractedColors"?: {
  "colorDark"?: {
  "hex"?: string;
  "isFallback"?: boolean;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "sources"?: Array<{
  "height"?: number;
  "url"?: string;
  "width"?: number;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  "date"?: {
  "year"?: number;
  [key: string]: unknown;
};
  "isAlbumPreRelease"?: boolean;
  "name"?: string;
  "playability"?: {
  "playable"?: boolean;
  "reason"?: string;
  [key: string]: unknown;
};
  "preReleaseEndDateTime"?: unknown;
  "type"?: string;
  "uri"?: string;
  "visualIdentity"?: {
  "squareCoverImage"?: {
  "__typename"?: string;
  "extractedColorSet"?: {
  "encoreBaseSetTextColor"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "highContrast"?: {
  "backgroundBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "backgroundTintedBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textBrightAccent"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textSubdued"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "higherContrast"?: {
  "backgroundBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "backgroundTintedBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textBrightAccent"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textSubdued"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "minContrast"?: {
  "backgroundBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "backgroundTintedBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textBrightAccent"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textSubdued"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  [key: string]: unknown;
}>;
  "artists"?: Array<{
  "id"?: string;
  "__typename"?: string;
  "onPlatformReputationTrait"?: {
  "verification"?: {
  "isVerified"?: boolean;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "profile"?: {
  "name"?: string;
  [key: string]: unknown;
};
  "uri"?: string;
  "visualIdentity"?: {
  "squareCoverImage"?: {
  "__typename"?: string;
  "extractedColorSet"?: {
  "encoreBaseSetTextColor"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "highContrast"?: {
  "backgroundBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "backgroundTintedBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textBrightAccent"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textSubdued"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "higherContrast"?: {
  "backgroundBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "backgroundTintedBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textBrightAccent"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textSubdued"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "minContrast"?: {
  "backgroundBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "backgroundTintedBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textBrightAccent"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textSubdued"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "visuals"?: {
  "avatarImage"?: {
  "extractedColors"?: {
  "colorDark"?: {
  "hex"?: string;
  "isFallback"?: boolean;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "sources"?: Array<{
  "height"?: number;
  "url"?: string;
  "width"?: number;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  [key: string]: unknown;
}>;
  "audiobooks"?: Array<{
  "id"?: string;
  "__typename"?: string;
  "accessInfo"?: {
  "accessExplanation"?: {
  "__typename"?: string;
  [key: string]: unknown;
};
  "isUserMemberOfAtLeastOneGroup"?: boolean;
  "signifier"?: {
  "text"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "authorsV2"?: Array<{
  "name"?: string;
  "uri"?: string;
  [key: string]: unknown;
}>;
  "coverArt"?: {
  "extractedColors"?: {
  "colorDark"?: {
  "hex"?: string;
  "isFallback"?: boolean;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "sources"?: Array<{
  "height"?: number;
  "url"?: string;
  "width"?: number;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  "description"?: string;
  "audiobookDuration"?: {
  "totalMilliseconds"?: number;
  [key: string]: unknown;
};
  "isPreRelease"?: boolean;
  "mediaType"?: string;
  "name"?: string;
  "preReleaseEndDateTime"?: {
  "isoString"?: string;
  [key: string]: unknown;
};
  "publishDate"?: {
  "isoString"?: string;
  "precision"?: string;
  [key: string]: unknown;
};
  "topics"?: Array<unknown>;
  "uri"?: string;
  "visualIdentity"?: {
  "squareCoverImage"?: {
  "__typename"?: string;
  "extractedColorSet"?: {
  "encoreBaseSetTextColor"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "highContrast"?: {
  "backgroundBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "backgroundTintedBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textBrightAccent"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textSubdued"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "higherContrast"?: {
  "backgroundBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "backgroundTintedBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textBrightAccent"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textSubdued"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "minContrast"?: {
  "backgroundBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "backgroundTintedBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textBrightAccent"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textSubdued"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  [key: string]: unknown;
}>;
  "episodes"?: Array<{
  "id"?: string;
  "__typename"?: string;
  "contentRating"?: {
  "label"?: string;
  [key: string]: unknown;
};
  "coverArt"?: {
  "extractedColors"?: {
  "colorDark"?: {
  "hex"?: string;
  "isFallback"?: boolean;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "sources"?: Array<{
  "height"?: number;
  "url"?: string;
  "width"?: number;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  "description"?: string;
  "duration"?: {
  "totalMilliseconds"?: number;
  [key: string]: unknown;
};
  "gatedEntityRelations"?: Array<unknown>;
  "mediaTypes"?: Array<string>;
  "name"?: string;
  "playability"?: {
  "reason"?: string;
  [key: string]: unknown;
};
  "playedState"?: {
  "playPositionMilliseconds"?: number;
  "state"?: string;
  [key: string]: unknown;
};
  "podcastV2"?: {
  "__typename"?: string;
  "data"?: {
  "__typename"?: string;
  "coverArt"?: {
  "sources"?: Array<{
  "height"?: number;
  "url"?: string;
  "width"?: number;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  "mediaType"?: string;
  "name"?: string;
  "publisher"?: {
  "name"?: string;
  [key: string]: unknown;
};
  "uri"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "releaseDate"?: {
  "isoString"?: string;
  "precision"?: string;
  [key: string]: unknown;
};
  "restrictions"?: {
  "paywallContent"?: boolean;
  [key: string]: unknown;
};
  "uri"?: string;
  "videoPreviewThumbnail"?: {
  "__typename"?: string;
  "imagePreview"?: {
  "__typename"?: string;
  "sources"?: Array<{
  "maxHeight"?: number;
  "maxWidth"?: number;
  "url"?: string;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "visualIdentity"?: {
  "squareCoverImage"?: {
  "__typename"?: string;
  "extractedColorSet"?: {
  "encoreBaseSetTextColor"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "highContrast"?: {
  "backgroundBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "backgroundTintedBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textBrightAccent"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textSubdued"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "higherContrast"?: {
  "backgroundBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "backgroundTintedBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textBrightAccent"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textSubdued"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "minContrast"?: {
  "backgroundBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "backgroundTintedBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textBrightAccent"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textSubdued"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  [key: string]: unknown;
}>;
  "genres"?: Array<{
  "id"?: string;
  "__typename"?: string;
  "image"?: {
  "extractedColors"?: {
  "colorDark"?: {
  "hex"?: string;
  "isFallback"?: boolean;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "sources"?: Array<{
  "height"?: number;
  "url"?: string;
  "width"?: number;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  "name"?: string;
  "uri"?: string;
  [key: string]: unknown;
}>;
  "playlists"?: Array<{
  "id"?: string;
  "__typename"?: string;
  "attributes"?: Array<unknown>;
  "description"?: string;
  "format"?: string;
  "images"?: Array<{
  "extractedColors"?: {
  "colorDark"?: {
  "hex"?: string;
  "isFallback"?: boolean;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "sources"?: Array<{
  "height"?: unknown;
  "url"?: string;
  "width"?: unknown;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
}>;
  "name"?: string;
  "ownerV2"?: {
  "__typename"?: string;
  "data"?: {
  "__typename"?: string;
  "avatar"?: {
  "sources"?: Array<{
  "height"?: number;
  "url"?: string;
  "width"?: number;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  "name"?: string;
  "uri"?: string;
  "username"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "uri"?: string;
  "visualIdentity"?: {
  "squareCoverImage"?: {
  "__typename"?: string;
  "extractedColorSet"?: {
  "encoreBaseSetTextColor"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "highContrast"?: {
  "backgroundBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "backgroundTintedBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textBrightAccent"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textSubdued"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "higherContrast"?: {
  "backgroundBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "backgroundTintedBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textBrightAccent"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textSubdued"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "minContrast"?: {
  "backgroundBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "backgroundTintedBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textBrightAccent"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textSubdued"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  [key: string]: unknown;
}>;
  "podcasts"?: Array<{
  "id"?: string;
  "__typename"?: string;
  "coverArt"?: {
  "extractedColors"?: {
  "colorDark"?: {
  "hex"?: string;
  "isFallback"?: boolean;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "sources"?: Array<{
  "height"?: number;
  "url"?: string;
  "width"?: number;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  "mediaType"?: string;
  "name"?: string;
  "publisher"?: {
  "name"?: string;
  [key: string]: unknown;
};
  "topics"?: Array<{
  "__typename"?: string;
  "title"?: string;
  "uri"?: string;
  [key: string]: unknown;
}>;
  "uri"?: string;
  "visualIdentity"?: {
  "squareCoverImage"?: {
  "__typename"?: string;
  "extractedColorSet"?: {
  "encoreBaseSetTextColor"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "highContrast"?: {
  "backgroundBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "backgroundTintedBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textBrightAccent"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textSubdued"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "higherContrast"?: {
  "backgroundBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "backgroundTintedBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textBrightAccent"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textSubdued"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "minContrast"?: {
  "backgroundBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "backgroundTintedBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textBrightAccent"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textSubdued"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  [key: string]: unknown;
}>;
  "topResultsV2"?: Array<{
  "id"?: string;
  "__typename"?: string;
  "coverArt"?: {
  "extractedColors"?: {
  "colorDark"?: {
  "hex"?: string;
  "isFallback"?: boolean;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "sources"?: Array<{
  "height"?: number;
  "url"?: string;
  "width"?: number;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  "mediaType"?: string;
  "name"?: string;
  "publisher"?: {
  "name"?: string;
  [key: string]: unknown;
};
  "topics"?: Array<{
  "__typename"?: string;
  "title"?: string;
  "uri"?: string;
  [key: string]: unknown;
}>;
  "uri"?: string;
  "visualIdentity"?: {
  "squareCoverImage"?: {
  "__typename"?: string;
  "extractedColorSet"?: {
  "encoreBaseSetTextColor"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "highContrast"?: {
  "backgroundBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "backgroundTintedBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textBrightAccent"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textSubdued"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "higherContrast"?: {
  "backgroundBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "backgroundTintedBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textBrightAccent"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textSubdued"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "minContrast"?: {
  "backgroundBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "backgroundTintedBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textBrightAccent"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textSubdued"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  [key: string]: unknown;
}>;
  "tracksV2"?: Array<{
  "__typename"?: string;
  "albumOfTrack"?: {
  "coverArt"?: {
  "extractedColors"?: {
  "colorDark"?: {
  "hex"?: string;
  "isFallback"?: boolean;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "sources"?: Array<{
  "height"?: number;
  "url"?: string;
  "width"?: number;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  "id"?: string;
  "name"?: string;
  "uri"?: string;
  "visualIdentity"?: {
  "squareCoverImage"?: {
  "__typename"?: string;
  "extractedColorSet"?: {
  "encoreBaseSetTextColor"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "highContrast"?: {
  "backgroundBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "backgroundTintedBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textBrightAccent"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textSubdued"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "higherContrast"?: {
  "backgroundBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "backgroundTintedBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textBrightAccent"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textSubdued"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "minContrast"?: {
  "backgroundBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "backgroundTintedBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textBrightAccent"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textSubdued"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "artists"?: Array<{
  "profile"?: {
  "name"?: string;
  [key: string]: unknown;
};
  "uri"?: string;
  [key: string]: unknown;
}>;
  "associationsV3"?: {
  "audioAssociations"?: {
  "totalCount"?: number;
  [key: string]: unknown;
};
  "videoAssociations"?: {
  "totalCount"?: number;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "contentRating"?: {
  "label"?: string;
  [key: string]: unknown;
};
  "duration"?: {
  "totalMilliseconds"?: number;
  [key: string]: unknown;
};
  "id"?: string;
  "trackMediaType"?: string;
  "name"?: string;
  "playability"?: {
  "playable"?: boolean;
  "reason"?: string;
  [key: string]: unknown;
};
  "uri"?: string;
  "visualIdentity"?: {
  "sixteenByNineCoverImage"?: unknown;
  [key: string]: unknown;
};
  [key: string]: unknown;
}>;
  "users"?: Array<unknown>;
  [key: string]: unknown;
};

export type GetV1SpotifyPodcastParams = {
  "id"?: string;
  "url"?: string;
};

export type GetV1SpotifyPodcastResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "id"?: string;
  "uri"?: string;
  "__typename"?: string;
  "accessInfo"?: unknown;
  "consumptionOrderV2"?: string;
  "contentCapabilityTrait"?: {
  "rateability"?: {
  "value"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "contentRatingV2"?: {
  "labels"?: Array<string>;
  [key: string]: unknown;
};
  "contentType"?: string;
  "coverArt"?: {
  "sources"?: Array<{
  "height"?: number;
  "url"?: string;
  "width"?: number;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  "description"?: string;
  "episodesV2"?: Array<{
  "entity"?: {
  "__typename"?: string;
  "data"?: {
  "__typename"?: string;
  "creator"?: unknown;
  "uri"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  [key: string]: unknown;
}>;
  "gatedEntityRelations"?: Array<unknown>;
  "htmlDescription"?: string;
  "mediaType"?: string;
  "musicAndTalk"?: boolean;
  "name"?: string;
  "playability"?: {
  "playable"?: boolean;
  "reason"?: string;
  "unplayabilityReasons"?: Array<unknown>;
  [key: string]: unknown;
};
  "publisher"?: {
  "name"?: string;
  [key: string]: unknown;
};
  "rating"?: {
  "averageRating"?: {
  "average"?: number;
  "showAverage"?: boolean;
  "totalRatings"?: number;
  [key: string]: unknown;
};
  "canRate"?: boolean;
  "rating"?: {
  "rating"?: number;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "saved"?: boolean;
  "sharingInfo"?: {
  "shareId"?: string;
  "shareUrl"?: string;
  [key: string]: unknown;
};
  "showTypes"?: Array<unknown>;
  "topics"?: Array<{
  "__typename"?: string;
  "title"?: string;
  "uri"?: string;
  [key: string]: unknown;
}>;
  "trailerV2"?: unknown;
  "visualIdentity"?: {
  "sixteenByNineCoverImage"?: unknown;
  "squareCoverImage"?: {
  "__typename"?: string;
  "extractedColorSet"?: {
  "encoreBaseSetTextColor"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "highContrast"?: {
  "backgroundBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "backgroundTintedBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textBrightAccent"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textSubdued"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "higherContrast"?: {
  "backgroundBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "backgroundTintedBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textBrightAccent"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textSubdued"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "minContrast"?: {
  "backgroundBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "backgroundTintedBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textBrightAccent"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textSubdued"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  [key: string]: unknown;
};

export type GetV1SpotifyPodcastEpisodesParams = {
  "id"?: string;
  "url"?: string;
  "cursor"?: number;
};

export type GetV1SpotifyPodcastEpisodesResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "id"?: string;
  "uri"?: string;
  "episodes"?: Array<{
  "__typename"?: string;
  "accessInfo"?: unknown;
  "audio"?: Array<{
  "url"?: string;
  [key: string]: unknown;
}>;
  "contentInformation"?: unknown;
  "contentRating"?: {
  "label"?: string;
  [key: string]: unknown;
};
  "contentRatingsV2"?: unknown;
  "contents"?: Array<unknown>;
  "coverArt"?: {
  "sources"?: Array<{
  "height"?: number;
  "url"?: string;
  "width"?: number;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  "creator"?: unknown;
  "description"?: string;
  "duration"?: {
  "totalMilliseconds"?: number;
  [key: string]: unknown;
};
  "gatedEntityRelations"?: Array<unknown>;
  "htmlDescription"?: string;
  "id"?: string;
  "mediaTypes"?: Array<string>;
  "name"?: string;
  "playability"?: {
  "playable"?: boolean;
  "reason"?: string;
  "unplayabilityReasons"?: Array<unknown>;
  [key: string]: unknown;
};
  "playedState"?: {
  "playPositionMilliseconds"?: number;
  "state"?: string;
  [key: string]: unknown;
};
  "podcastV2"?: {
  "__typename"?: string;
  "coverArt"?: {
  "sources"?: Array<{
  "height"?: number;
  "url"?: string;
  "width"?: number;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  "name"?: string;
  "showTypes"?: Array<unknown>;
  "trailerV2"?: unknown;
  "uri"?: string;
  "accessInfo"?: unknown;
  [key: string]: unknown;
};
  "previewPlayback"?: {
  "audioPreview"?: {
  "cdnUrl"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "releaseDate"?: {
  "isoString"?: string;
  "precision"?: string;
  [key: string]: unknown;
};
  "restrictions"?: {
  "paywallContent"?: boolean;
  [key: string]: unknown;
};
  "segments"?: unknown;
  "sharingInfo"?: {
  "shareId"?: string;
  "shareUrl"?: string;
  [key: string]: unknown;
};
  "transcripts"?: Array<unknown>;
  "type"?: string;
  "uri"?: string;
  "visualIdentity"?: {
  "sixteenByNineCoverImage"?: {
  "image"?: {
  "__typename"?: string;
  "sources"?: Array<{
  "maxHeight"?: number;
  "maxWidth"?: number;
  "url"?: string;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "squareCoverImage"?: {
  "__typename"?: string;
  "extractedColorSet"?: {
  "encoreBaseSetTextColor"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "highContrast"?: {
  "backgroundBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "backgroundTintedBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textBrightAccent"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textSubdued"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "higherContrast"?: {
  "backgroundBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "backgroundTintedBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textBrightAccent"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textSubdued"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "minContrast"?: {
  "backgroundBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "backgroundTintedBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textBase"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textBrightAccent"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  "textSubdued"?: {
  "alpha"?: number;
  "blue"?: number;
  "green"?: number;
  "red"?: number;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  [key: string]: unknown;
}>;
  "cursor"?: number;
  "totalCount"?: number;
  [key: string]: unknown;
};

export type GetV1SoundcloudArtistParams = {
  "handle"?: string;
  "url"?: string;
};

export type GetV1SoundcloudArtistResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "avatar_url"?: string;
  "city"?: string;
  "comments_count"?: number;
  "country_code"?: string;
  "created_at"?: unknown;
  "creator_subscriptions"?: Array<{
  "product"?: {
  "id"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
}>;
  "creator_subscription"?: {
  "product"?: {
  "id"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "description"?: string;
  "followers_count"?: number;
  "followings_count"?: number;
  "first_name"?: string;
  "full_name"?: string;
  "groups_count"?: number;
  "id"?: number;
  "kind"?: string;
  "last_modified"?: string;
  "last_name"?: string;
  "likes_count"?: number;
  "playlist_likes_count"?: number;
  "permalink"?: string;
  "permalink_url"?: string;
  "playlist_count"?: number;
  "reposts_count"?: unknown;
  "track_count"?: number;
  "uri"?: string;
  "urn"?: string;
  "username"?: string;
  "verified"?: boolean;
  "visuals"?: {
  "urn"?: string;
  "enabled"?: boolean;
  "visuals"?: Array<{
  "urn"?: string;
  "entry_time"?: number;
  "visual_url"?: string;
  [key: string]: unknown;
}>;
  "tracking"?: unknown;
  [key: string]: unknown;
};
  "badges"?: {
  "pro"?: boolean;
  "creator_mid_tier"?: boolean;
  "pro_unlimited"?: boolean;
  "verified"?: boolean;
  [key: string]: unknown;
};
  "station_urn"?: string;
  "station_permalink"?: string;
  "date_of_birth"?: unknown;
  [key: string]: unknown;
};

export type GetV1SoundcloudArtistTracksParams = {
  "handle"?: string;
  "url"?: string;
  "cursor"?: string;
};

export type GetV1SoundcloudArtistTracksResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "tracks"?: Array<{
  "artwork_url"?: string;
  "caption"?: unknown;
  "commentable"?: boolean;
  "comment_count"?: number;
  "created_at"?: string;
  "description"?: unknown;
  "downloadable"?: boolean;
  "download_count"?: number;
  "duration"?: number;
  "full_duration"?: number;
  "embeddable_by"?: string;
  "genre"?: string;
  "has_downloads_left"?: boolean;
  "id"?: number;
  "kind"?: string;
  "label_name"?: string;
  "last_modified"?: string;
  "license"?: string;
  "likes_count"?: number;
  "permalink"?: string;
  "permalink_url"?: string;
  "playback_count"?: number;
  "public"?: boolean;
  "publisher_metadata"?: {
  "id"?: number;
  "urn"?: string;
  "artist"?: string;
  "album_title"?: string;
  "contains_music"?: boolean;
  "upc_or_ean"?: string;
  "isrc"?: string;
  "explicit"?: boolean;
  "p_line"?: string;
  "p_line_for_display"?: string;
  "c_line"?: string;
  "c_line_for_display"?: string;
  "release_title"?: string;
  [key: string]: unknown;
};
  "purchase_title"?: unknown;
  "purchase_url"?: unknown;
  "release_date"?: string;
  "reposts_count"?: number;
  "secret_token"?: unknown;
  "sharing"?: string;
  "state"?: string;
  "streamable"?: boolean;
  "tag_list"?: string;
  "title"?: string;
  "uri"?: string;
  "urn"?: string;
  "user_id"?: number;
  "visuals"?: unknown;
  "waveform_url"?: string;
  "display_date"?: string;
  "media"?: {
  "transcodings"?: Array<{
  "url"?: string;
  "preset"?: string;
  "duration"?: number;
  "snipped"?: boolean;
  "format"?: {
  "protocol"?: string;
  "mime_type"?: string;
  [key: string]: unknown;
};
  "quality"?: string;
  "is_legacy_transcoding"?: boolean;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  "station_urn"?: string;
  "station_permalink"?: string;
  "track_authorization"?: string;
  "monetization_model"?: string;
  "policy"?: string;
  "user"?: {
  "avatar_url"?: string;
  "first_name"?: string;
  "followers_count"?: number;
  "full_name"?: string;
  "id"?: number;
  "kind"?: string;
  "last_modified"?: string;
  "last_name"?: string;
  "permalink"?: string;
  "permalink_url"?: string;
  "uri"?: string;
  "urn"?: string;
  "username"?: string;
  "verified"?: boolean;
  "city"?: string;
  "country_code"?: string;
  "badges"?: {
  "pro"?: boolean;
  "creator_mid_tier"?: boolean;
  "pro_unlimited"?: boolean;
  "verified"?: boolean;
  [key: string]: unknown;
};
  "station_urn"?: string;
  "station_permalink"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
}>;
  "cursor"?: string;
  [key: string]: unknown;
};

export type GetV1SoundcloudTrackParams = {
  "url": string;
};

export type GetV1SoundcloudTrackResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "artwork_url"?: string;
  "caption"?: unknown;
  "commentable"?: boolean;
  "comment_count"?: number;
  "created_at"?: string;
  "description"?: unknown;
  "downloadable"?: boolean;
  "download_count"?: number;
  "duration"?: number;
  "full_duration"?: number;
  "embeddable_by"?: string;
  "genre"?: string;
  "has_downloads_left"?: boolean;
  "id"?: number;
  "kind"?: string;
  "label_name"?: string;
  "last_modified"?: string;
  "license"?: string;
  "likes_count"?: number;
  "permalink"?: string;
  "permalink_url"?: string;
  "playback_count"?: number;
  "public"?: boolean;
  "publisher_metadata"?: {
  "id"?: number;
  "urn"?: string;
  "artist"?: string;
  "album_title"?: string;
  "contains_music"?: boolean;
  "upc_or_ean"?: string;
  "isrc"?: string;
  "explicit"?: boolean;
  "p_line"?: string;
  "p_line_for_display"?: string;
  "c_line"?: string;
  "c_line_for_display"?: string;
  "release_title"?: string;
  [key: string]: unknown;
};
  "purchase_title"?: unknown;
  "purchase_url"?: unknown;
  "release_date"?: string;
  "reposts_count"?: number;
  "secret_token"?: unknown;
  "sharing"?: string;
  "state"?: string;
  "streamable"?: boolean;
  "tag_list"?: string;
  "title"?: string;
  "uri"?: string;
  "urn"?: string;
  "user_id"?: number;
  "visuals"?: unknown;
  "waveform_url"?: string;
  "display_date"?: string;
  "media"?: {
  "transcodings"?: Array<{
  "url"?: string;
  "preset"?: string;
  "duration"?: number;
  "snipped"?: boolean;
  "format"?: {
  "protocol"?: string;
  "mime_type"?: string;
  [key: string]: unknown;
};
  "quality"?: string;
  "is_legacy_transcoding"?: boolean;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  "station_urn"?: string;
  "station_permalink"?: string;
  "track_authorization"?: string;
  "monetization_model"?: string;
  "policy"?: string;
  "user"?: {
  "avatar_url"?: string;
  "first_name"?: string;
  "followers_count"?: number;
  "full_name"?: string;
  "id"?: number;
  "kind"?: string;
  "last_modified"?: string;
  "last_name"?: string;
  "permalink"?: string;
  "permalink_url"?: string;
  "uri"?: string;
  "urn"?: string;
  "username"?: string;
  "verified"?: boolean;
  "city"?: string;
  "country_code"?: string;
  "badges"?: {
  "pro"?: boolean;
  "creator_mid_tier"?: boolean;
  "pro_unlimited"?: boolean;
  "verified"?: boolean;
  [key: string]: unknown;
};
  "station_urn"?: string;
  "station_permalink"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
};

export type GetV1KwaiProfileParams = {
  "handle"?: string;
  "url"?: string;
};

export type GetV1KwaiProfileResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "data"?: {
  "id"?: number;
  "eid"?: string;
  "handle"?: string;
  "username"?: string;
  "bio"?: string;
  "url"?: string;
  "avatar_url"?: string;
  "verified"?: boolean;
  "verified_description"?: string;
  "verified_number"?: unknown;
  "gender"?: unknown;
  "follower_count"?: number;
  "following_count"?: number;
  "like_count"?: number;
  "public_post_count"?: number;
  "private_post_count"?: number;
  "is_private"?: boolean;
  [key: string]: unknown;
};
  [key: string]: unknown;
};

export type GetV1KwaiUserPostsParams = {
  "handle"?: string;
  "url"?: string;
  "cursor"?: string;
  "count"?: number;
};

export type GetV1KwaiUserPostsResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "data"?: {
  "posts"?: Array<{
  "id"?: string;
  "photo_id"?: number;
  "url"?: string;
  "caption"?: string;
  "created_at"?: string;
  "created_at_text"?: string;
  "video_url"?: string;
  "cover_url"?: string;
  "view_count"?: number;
  "like_count"?: number;
  "comment_count"?: number;
  "forward_count"?: number;
  "author"?: {
  "id"?: number;
  "handle"?: string;
  "username"?: string;
  "avatar_url"?: string;
  "verified"?: boolean;
  "verified_description"?: string;
  [key: string]: unknown;
};
  "music"?: {
  "id"?: number;
  "name"?: string;
  "artist"?: string;
  "url"?: string;
  [key: string]: unknown;
};
  "tags"?: Array<unknown>;
  [key: string]: unknown;
}>;
  "albums"?: Array<unknown>;
  "cursor"?: string;
  "has_more"?: boolean;
  [key: string]: unknown;
};
  [key: string]: unknown;
};

export type GetV1KwaiPostParams = {
  "url"?: string;
};

export type GetV1KwaiPostResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "data"?: {
  "id"?: string;
  "photo_id"?: number;
  "url"?: string;
  "caption"?: string;
  "created_at"?: string;
  "created_at_text"?: string;
  "video_url"?: string;
  "cover_url"?: string;
  "view_count"?: number;
  "like_count"?: number;
  "comment_count"?: number;
  "forward_count"?: number;
  "author"?: {
  "id"?: number;
  "handle"?: string;
  "username"?: string;
  "avatar_url"?: string;
  "verified"?: boolean;
  "verified_description"?: string;
  [key: string]: unknown;
};
  "music"?: {
  "id"?: number;
  "name"?: string;
  "artist"?: string;
  "url"?: string;
  [key: string]: unknown;
};
  "tags"?: Array<unknown>;
  [key: string]: unknown;
};
  [key: string]: unknown;
};

export type GetV1KickClipParams = {
  "url": string;
};

export type GetV1KickClipResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "clip"?: {
  "id"?: string;
  "livestream_id"?: string;
  "category_id"?: string;
  "channel_id"?: number;
  "user_id"?: number;
  "title"?: string;
  "clip_url"?: string;
  "thumbnail_url"?: string;
  "privacy"?: string;
  "likes"?: number;
  "liked"?: boolean;
  "views"?: number;
  "duration"?: number;
  "started_at"?: string;
  "created_at"?: string;
  "is_mature"?: boolean;
  "video_url"?: string;
  "view_count"?: number;
  "likes_count"?: number;
  "vod"?: {
  "id"?: string;
  [key: string]: unknown;
};
  "category"?: {
  "id"?: number;
  "name"?: string;
  "slug"?: string;
  "responsive"?: string;
  "banner"?: string;
  "parent_category"?: string;
  [key: string]: unknown;
};
  "creator"?: {
  "id"?: number;
  "username"?: string;
  "slug"?: string;
  "profile_picture"?: unknown;
  [key: string]: unknown;
};
  "channel"?: {
  "id"?: number;
  "username"?: string;
  "slug"?: string;
  "profile_picture"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  [key: string]: unknown;
};

export type GetV1SnapchatProfileParams = {
  "handle": string;
};

export type GetV1SnapchatProfileResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "userProfile"?: {
  "username"?: string;
  "title"?: string;
  "snapcodeImageUrl"?: string;
  "badge"?: number;
  "categoryStringId"?: string;
  "subcategoryStringId"?: string;
  "subscriberCount"?: string;
  "bio"?: string;
  "websiteUrl"?: string;
  "profilePictureUrl"?: string;
  "address"?: string;
  "bitmoji3d"?: unknown;
  "hasCuratedHighlights"?: boolean;
  "hasSpotlightHighlights"?: boolean;
  "mutableName"?: string;
  "publisherType"?: string;
  "squareHeroImageUrl"?: string;
  "primaryColor"?: string;
  "hasStory"?: boolean;
  "relatedAccountsInfo"?: Array<{
  "publicProfileInfo"?: {
  "username"?: string;
  "title"?: string;
  "snapcodeImageUrl"?: string;
  "badge"?: number;
  "categoryStringId"?: string;
  "subcategoryStringId"?: string;
  "subscriberCount"?: string;
  "bio"?: string;
  "websiteUrl"?: string;
  "profilePictureUrl"?: string;
  "address"?: string;
  "bitmoji3d"?: unknown;
  "hasCuratedHighlights"?: boolean;
  "hasSpotlightHighlights"?: boolean;
  "mutableName"?: string;
  "publisherType"?: string;
  "squareHeroImageUrl"?: string;
  "primaryColor"?: string;
  "hasStory"?: boolean;
  "relatedAccountsInfo"?: Array<unknown>;
  "creationTimestampMs"?: unknown;
  "lastUpdateTimestampMs"?: unknown;
  "businessProfileId"?: string;
  [key: string]: unknown;
};
  "subscribeLink"?: {
  "oneLinkBaseUrl"?: string;
  "pidKeys"?: Array<string>;
  "pidFallbackValue"?: string;
  "campaignKeys"?: Array<string>;
  "campaignFallbackValue"?: string;
  "googleClickIdParam"?: string;
  "deepLinkUrl"?: string;
  "iosAppStoreUrl"?: string;
  "desktopPageUrl"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
}>;
  "creationTimestampMs"?: {
  "value"?: string;
  [key: string]: unknown;
};
  "lastUpdateTimestampMs"?: {
  "value"?: string;
  [key: string]: unknown;
};
  "businessProfileId"?: string;
  [key: string]: unknown;
};
  "story"?: unknown;
  "curatedHighlights"?: Array<{
  "storyType"?: number;
  "snapList"?: Array<{
  "snapIndex"?: number;
  "snapId"?: {
  "value"?: string;
  [key: string]: unknown;
};
  "snapMediaType"?: number;
  "snapUrls"?: {
  "mediaUrl"?: string;
  "mediaPreviewUrl"?: {
  "value"?: string;
  [key: string]: unknown;
};
  "overlayUrl"?: unknown;
  "attachmentUrl"?: unknown;
  [key: string]: unknown;
};
  "isSponsored"?: unknown;
  "timestampInSec"?: {
  "value"?: string;
  [key: string]: unknown;
};
  "snapTitle"?: unknown;
  "snapSubtitles"?: unknown;
  "lat"?: unknown;
  "lng"?: unknown;
  "hasAttachment"?: unknown;
  "intervalStartTimeMs"?: unknown;
  "audioTranscriptionObjectUrl"?: unknown;
  [key: string]: unknown;
}>;
  "storyId"?: {
  "value"?: string;
  [key: string]: unknown;
};
  "storyTitle"?: {
  "value"?: string;
  [key: string]: unknown;
};
  "thumbnailUrl"?: {
  "value"?: string;
  [key: string]: unknown;
};
  "storySubtitle"?: unknown;
  "storyShareId"?: unknown;
  "canonicalUrlSuffix"?: unknown;
  "emoji"?: unknown;
  "storyTapId"?: string;
  "videoTrackUrl"?: unknown;
  "highlightId"?: {
  "value"?: string;
  [key: string]: unknown;
};
  "isAttributed"?: unknown;
  [key: string]: unknown;
}>;
  "spotlightHighlights"?: Array<{
  "storyType"?: number;
  "snapList"?: Array<{
  "snapIndex"?: number;
  "snapId"?: {
  "value"?: string;
  [key: string]: unknown;
};
  "snapMediaType"?: number;
  "snapUrls"?: {
  "mediaUrl"?: string;
  "mediaPreviewUrl"?: {
  "value"?: string;
  [key: string]: unknown;
};
  "overlayUrl"?: unknown;
  "attachmentUrl"?: unknown;
  [key: string]: unknown;
};
  "isSponsored"?: unknown;
  "timestampInSec"?: {
  "value"?: string;
  [key: string]: unknown;
};
  "snapTitle"?: unknown;
  "snapSubtitles"?: unknown;
  "lat"?: unknown;
  "lng"?: unknown;
  "hasAttachment"?: unknown;
  "intervalStartTimeMs"?: unknown;
  "audioTranscriptionObjectUrl"?: unknown;
  [key: string]: unknown;
}>;
  "storyId"?: {
  "value"?: string;
  [key: string]: unknown;
};
  "storyTitle"?: {
  "value"?: string;
  [key: string]: unknown;
};
  "thumbnailUrl"?: {
  "value"?: string;
  [key: string]: unknown;
};
  "storySubtitle"?: unknown;
  "storyShareId"?: unknown;
  "canonicalUrlSuffix"?: unknown;
  "emoji"?: unknown;
  "storyTapId"?: string;
  "videoTrackUrl"?: unknown;
  "highlightId"?: {
  "value"?: string;
  [key: string]: unknown;
};
  "isAttributed"?: unknown;
  [key: string]: unknown;
}>;
  "spotlightStoryMetadata"?: Array<{
  "videoMetadata"?: {
  "name"?: string;
  "description"?: string;
  "thumbnailUrl"?: string;
  "uploadDateMs"?: string;
  "viewCount"?: string;
  "contentUrl"?: string;
  "creator"?: {
  "$case"?: string;
  "personCreator"?: {
  "username"?: string;
  "url"?: string;
  "name"?: string;
  "followerCount"?: string;
  "websiteUrl"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "durationMs"?: string;
  "width"?: number;
  "height"?: number;
  "keywords"?: Array<unknown>;
  "shareCount"?: string;
  "embeddedTextCaption"?: string;
  [key: string]: unknown;
};
  "userMetadata"?: unknown;
  "lensMetadata"?: unknown;
  "hashtags"?: Array<unknown>;
  "contextCards"?: Array<{
  "contextType"?: number;
  "title"?: string;
  "subtitle"?: string;
  "url"?: string;
  "thumbnailUrl"?: string;
  "snapcodeUrl"?: string;
  "thumbnailType"?: number;
  "hasBadge"?: boolean;
  [key: string]: unknown;
}>;
  "engagementStats"?: {
  "viewCount"?: string;
  "shareCount"?: string;
  "commentCount"?: string;
  [key: string]: unknown;
};
  "deeplink"?: string;
  "oneLinkParams"?: {
  "oneLinkBaseUrl"?: string;
  "pidKeys"?: Array<string>;
  "pidFallbackValue"?: string;
  "campaignKeys"?: Array<string>;
  "campaignFallbackValue"?: string;
  "googleClickIdParam"?: string;
  "deepLinkUrl"?: string;
  "iosAppStoreUrl"?: string;
  "desktopPageUrl"?: string;
  [key: string]: unknown;
};
  "description"?: string;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};

export type GetV1SnapchatSpotlightParams = {
  "url": string;
};

export type GetV1SnapchatSpotlightResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "spotlight"?: {
  "snapId"?: string;
  "storyId"?: string;
  "description"?: string;
  "llmTitle"?: unknown;
  "llmDescription"?: unknown;
  "viewCount"?: number;
  "shareCount"?: number;
  "commentCount"?: number;
  "engagementStats"?: {
  "viewCount"?: number;
  "shareCount"?: number;
  "commentCount"?: number;
  "boostCount"?: number;
  "recommendCount"?: number;
  [key: string]: unknown;
};
  "creator"?: {
  "$case"?: string;
  "personCreator"?: {
  "username"?: string;
  "url"?: string;
  "name"?: string;
  "followerCount"?: string;
  "websiteUrl"?: string;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "durationMs"?: number;
  "width"?: number;
  "height"?: number;
  "uploadDateMs"?: number;
  "thumbnailUrl"?: string;
  "contentUrl"?: string;
  "raw"?: {
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "linkPreview"?: {
  [key: string]: unknown;
};
  "pageMetadata"?: {
  [key: string]: unknown;
};
  "videoMetadata"?: {
  [key: string]: unknown;
};
  [key: string]: unknown;
};

export type GetV1SnapchatSpotlightCommentsParams = {
  "url": string;
  "cursor"?: string;
};

export type GetV1SnapchatSpotlightCommentsResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "snapId"?: string;
  "comments"?: Array<{
  "replyText"?: string;
  "replyPosterDisplayName"?: string;
  "replyTimestampMs"?: string;
  "threadedReplyCount"?: number;
  "reactCounts"?: Array<{
  "reactTypeId"?: number;
  "reactCount"?: number;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
}>;
  "cursor"?: string;
  "hasMore"?: boolean;
  [key: string]: unknown;
};

export type GetV1FindSocialProfilesParams = {
  "platform": "instagram" | "tiktok" | "youtube" | "x" | "twitter" | "facebook";
  "handle": string;
  "cache_max_age"?: "1d" | "3d" | "7d" | "14d" | "30d";
};

export type GetV1FindSocialProfilesResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "source"?: {
  "platform"?: string;
  "handle"?: string;
  "url"?: string;
  [key: string]: unknown;
};
  "profiles"?: Array<({
  "platform"?: string;
  "handle"?: string;
  "url"?: string;
  "confidence"?: number;
  "evidence"?: Array<string>;
  [key: string]: unknown;
}) | ({
  "platform"?: string;
  "handle"?: string;
  "url"?: string;
  "confidence"?: number;
  "evidence"?: Array<string>;
  [key: string]: unknown;
})>;
  "link_in_bio_urls"?: Array<string>;
  "expanded_website_urls"?: Array<string>;
  "source_linked_profile_urls"?: Array<string>;
  "failed_source_linked_profile_urls"?: Array<unknown>;
  "same_handle_candidate_urls"?: Array<string>;
  "partial"?: boolean;
  "failed_link_in_bio_urls"?: Array<unknown>;
  "failed_website_urls"?: Array<unknown>;
  "same_handle_search_partial"?: boolean;
  "google_search_used"?: boolean;
  "google_search_failed"?: boolean;
  "google_candidate_urls"?: Array<string>;
  "google_candidate_link_in_bio_urls"?: Array<string>;
  "failed_google_candidate_link_in_bio_urls"?: Array<unknown>;
  "verified_google_candidate_urls"?: Array<string>;
  "failed_google_candidate_urls"?: Array<unknown>;
  "google_verification_partial"?: boolean;
  [key: string]: unknown;
};

export type GetV1DetectAgeGenderParams = {
  "url": string;
};

export type GetV1DetectAgeGenderResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "ageRange"?: {
  "low"?: number;
  "high"?: number;
  [key: string]: unknown;
};
  "gender"?: string;
  "confidence"?: {
  "gender"?: number;
  [key: string]: unknown;
};
  [key: string]: unknown;
};

export type GetV1LinktreeParams = {
  "url": string;
  "cache_max_age"?: "1d" | "3d" | "7d" | "14d" | "30d";
};

export type GetV1LinktreeResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "id"?: number;
  "username"?: string;
  "profilePictureUrl"?: string;
  "description"?: string;
  "verticals"?: Array<string>;
  "linkPlatforms"?: Array<string>;
  "timezone"?: string;
  "links"?: Array<{
  "id"?: number;
  "type"?: string;
  "title"?: string;
  "url"?: string;
  [key: string]: unknown;
}>;
  "instagram"?: string;
  "tiktok"?: string;
  "spotify"?: string;
  "youtube"?: string;
  "soundcloud"?: string;
  "apple_music"?: string;
  "email_address"?: string;
  [key: string]: unknown;
};

export type GetV1KomiParams = {
  "url": string;
  "cache_max_age"?: "1d" | "3d" | "7d" | "14d" | "30d";
};

export type GetV1KomiResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "id"?: string;
  "username"?: string;
  "avatar"?: string;
  "bio"?: string;
  "firstName"?: string;
  "lastName"?: string;
  "displayName"?: string;
  "displayNameImage"?: unknown;
  "instagram"?: string;
  "tiktok"?: string;
  "youtube"?: string;
  "twitter"?: string;
  "facebook"?: string;
  "snapchat"?: string;
  "website"?: unknown;
  "links"?: Array<({
  "id"?: string;
  "url"?: string;
  "order"?: number;
  "title"?: string;
  "visible"?: boolean;
  "moduleId"?: string;
  "thumbnail"?: string;
  "versionId"?: string;
  "type"?: string;
  [key: string]: unknown;
}) | ({
  "id"?: string;
  "url"?: string;
  "order"?: number;
  "price"?: number;
  "title"?: string;
  "visible"?: boolean;
  "currency"?: string;
  "moduleId"?: string;
  "thumbnail"?: string;
  "versionId"?: string;
  "type"?: string;
  [key: string]: unknown;
})>;
  [key: string]: unknown;
};

export type GetV1PillarParams = {
  "url": string;
  "cache_max_age"?: "1d" | "3d" | "7d" | "14d" | "30d";
};

export type GetV1PillarResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "id"?: string;
  "first_name"?: string;
  "last_name"?: string;
  "email_primary"?: string;
  "location"?: string;
  "email"?: string;
  "amazon"?: string;
  "medium"?: string;
  "tiktok"?: string;
  "twitch"?: string;
  "discord"?: string;
  "patreon"?: string;
  "spotify"?: string;
  "twitter"?: string;
  "youtube"?: string;
  "facebook"?: string;
  "linkedin"?: string;
  "snapchat"?: string;
  "instagram"?: string;
  "soundcloud"?: string;
  "apple_app_store"?: string;
  "google_app_store"?: string;
  "links"?: Array<({
  "id"?: string;
  "type"?: string;
  "title"?: string;
  "url"?: string;
  "clicks"?: number;
  "order"?: unknown;
  [key: string]: unknown;
}) | ({
  "id"?: string;
  "type"?: string;
  "title"?: string;
  "url"?: string;
  "clicks"?: number;
  "order"?: number;
  [key: string]: unknown;
})>;
  "products"?: Array<{
  "id"?: string;
  "title"?: string;
  "price"?: number;
  "url"?: string;
  "name"?: string;
  "description"?: string;
  "image"?: string;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};

export type GetV1LinkbioParams = {
  "url": string;
  "cache_max_age"?: "1d" | "3d" | "7d" | "14d" | "30d";
};

export type GetV1LinkbioResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "handle"?: string;
  "id"?: string;
  "instagram"?: unknown;
  "email"?: unknown;
  "tiktok"?: unknown;
  "youtube"?: unknown;
  "twitter"?: unknown;
  "whatsapp"?: unknown;
  "website"?: unknown;
  "links"?: Array<{
  "url"?: string;
  "text"?: string;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};

export type GetV1AmazonShopParams = {
  "url": string;
  "pageToken"?: string;
};

export type GetV1AmazonShopResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "avatar"?: string;
  "name"?: string;
  "description"?: string;
  "socials"?: Array<string>;
  "lists"?: Array<{
  "title"?: string;
  "itemCount"?: number;
  "image"?: string;
  "url"?: string;
  [key: string]: unknown;
}>;
  "videos"?: Array<{
  "id"?: string;
  "title"?: string;
  "thumbnail"?: string;
  "asins"?: Array<string>;
  [key: string]: unknown;
}>;
  "trendingPicks"?: Array<{
  "url"?: string;
  "image"?: string;
  "price"?: number;
  "discount"?: number;
  [key: string]: unknown;
}>;
  "curations"?: Array<{
  "title"?: string;
  "postCount"?: number;
  "image"?: string;
  "url"?: string;
  [key: string]: unknown;
}>;
  "pageToken"?: string;
  [key: string]: unknown;
};

export type GetV1AccountCreditBalanceParams = Record<string, never>;

export type GetV1AccountCreditBalanceResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "creditCount"?: number;
  [key: string]: unknown;
};

export type GetV1AccountGetApiUsageParams = {
  "page"?: string;
  "endpoint"?: string;
  "statusCode"?: string;
};

export type GetV1AccountGetApiUsageResponse = Array<{
  "id"?: string;
  "endpoint"?: string;
  "status_code"?: number;
  "duration_ms"?: number;
  "success"?: boolean;
  "response_time"?: string;
  "request_time"?: string;
  "request_payload"?: {
  "handle"?: string;
  [key: string]: unknown;
};
  "http_method"?: string;
  "created_at"?: string;
  "duration_secs"?: number;
  "credits"?: number;
  [key: string]: unknown;
}>;

export type GetV1AccountGetDailyUsageCountParams = Record<string, never>;

export type GetV1AccountGetDailyUsageCountResponse = Array<{
  "usage_date"?: string;
  "total_credits"?: string;
  "request_count"?: string;
  [key: string]: unknown;
}>;

export type GetV1AccountGetMostUsedRoutesParams = {
  "start_time"?: string;
  "end_time"?: string;
};

export type GetV1AccountGetMostUsedRoutesResponse = Array<{
  "base_endpoint"?: string;
  "call_count"?: string;
  "total_credits"?: string;
  [key: string]: unknown;
}>;

export type GetV1LinkmeParams = {
  "url": string;
  "cache_max_age"?: "1d" | "3d" | "7d" | "14d" | "30d";
};

export type GetV1LinkmeResponse = {
  "success"?: boolean;
  "credits_remaining"?: number;
  "credits_charged"?: number;
  "profile"?: {
  "id"?: string;
  "firstName"?: string;
  "lastName"?: string;
  "username"?: string;
  "verifiedAccount"?: number;
  "bio"?: string;
  "isAmbassador"?: number;
  "friendStatus"?: number;
  "profileVisitCount"?: string;
  "isDefaultProfilePicture"?: boolean;
  "profileImage"?: string;
  "profileImageWebp"?: string;
  "isPrivate"?: number;
  "referralLink"?: string;
  "deeplink"?: string;
  "logo"?: string;
  "logoMetaData"?: string;
  "QRCode"?: string;
  "webTheme"?: string;
  "linkmeCustomIcon"?: string;
  "cover"?: string;
  "createdAt"?: string;
  "updatedAt"?: string;
  "stripeStatus"?: {
  "tipsEnabled"?: number;
  "stripeAccountId"?: string;
  "stripeEnabled"?: boolean;
  [key: string]: unknown;
};
  "killer"?: number;
  "hideBottomButtons"?: number;
  "customMailForm"?: number;
  "hideAddToContacts"?: number;
  "subscriptionFeature"?: string;
  "showForm"?: boolean;
  "subscriptionType"?: number;
  "displayNameOption"?: string;
  "trackingPixels"?: Array<unknown>;
  "isMuteEnable"?: number;
  "totalLinks"?: number;
  "chatID"?: string;
  "infoLinks"?: Array<{
  "title"?: string;
  "linkId"?: number;
  "isCustom"?: boolean;
  "links"?: Array<{
  "webLinkId"?: number;
  "linkImage"?: string;
  "linkValue"?: string;
  "faceValue"?: string;
  "isCustom"?: boolean;
  "isAdult"?: boolean;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
}>;
  "businessInfo"?: unknown;
  "webLinks"?: Array<{
  "title"?: string;
  "linkId"?: number;
  "isCustom"?: boolean;
  "links"?: Array<{
  "webLinkId"?: number;
  "linkImage"?: string;
  "linkValue"?: string;
  "faceValue"?: string;
  "baseUrl"?: string;
  "isCustom"?: boolean;
  "isAdult"?: boolean;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
}>;
  "customisedTheme"?: {
  "verifiedIcon"?: string;
  "backgroundColor"?: string;
  "backgroundImage"?: string;
  "mainTextColor"?: string;
  "level1TextColor"?: string;
  "level2TextColor"?: string;
  "featuredLinkTitles"?: unknown;
  "bioBackground"?: string;
  "profilePicture"?: string;
  "customFont"?: string;
  [key: string]: unknown;
};
  "totalFollowers"?: unknown;
  "sectionSettings"?: {
  "shouts"?: {
  "enabled"?: boolean;
  "position"?: unknown;
  [key: string]: unknown;
};
  [key: string]: unknown;
};
  "sectionVisibility"?: Array<{
  "section"?: string;
  "order"?: number;
  "enabled"?: number;
  [key: string]: unknown;
}>;
  [key: string]: unknown;
};
  [key: string]: unknown;
};

export class ScrapeCreators extends BaseClient {

  /** Profile */

  getV1TiktokProfile(params: GetV1TiktokProfileParams = {}, options?: RequestOptions): Promise<GetV1TiktokProfileResponse> {

    return this.request<GetV1TiktokProfileResponse>("GET", "/v1/tiktok/profile", params as unknown as Record<string, unknown>, ["handle","user_id","cache_max_age"], [], [], options);

  }

  /** Profile Region */

  getV1TiktokProfileRegion(params: GetV1TiktokProfileRegionParams, options?: RequestOptions): Promise<GetV1TiktokProfileRegionResponse> {

    return this.request<GetV1TiktokProfileRegionResponse>("GET", "/v1/tiktok/profile/region", params as unknown as Record<string, unknown>, ["handle"], [], [], options);

  }

  /** User's Audience Demographics */

  getV1TiktokUserAudience(params: GetV1TiktokUserAudienceParams, options?: RequestOptions): Promise<GetV1TiktokUserAudienceResponse> {

    return this.request<GetV1TiktokUserAudienceResponse>("GET", "/v1/tiktok/user/audience", params as unknown as Record<string, unknown>, ["handle"], [], [], options);

  }

  /** Collection Videos */

  getV1TiktokCollectionVideos(params: GetV1TiktokCollectionVideosParams, options?: RequestOptions): Promise<GetV1TiktokCollectionVideosResponse> {

    return this.request<GetV1TiktokCollectionVideosResponse>("GET", "/v1/tiktok/collection/videos", params as unknown as Record<string, unknown>, ["url","cursor"], [], [], options);

  }

  /** Profile Videos */

  getV3TiktokProfileVideos(params: GetV3TiktokProfileVideosParams, options?: RequestOptions): Promise<GetV3TiktokProfileVideosResponse> {

    return this.request<GetV3TiktokProfileVideosResponse>("GET", "/v3/tiktok/profile/videos", params as unknown as Record<string, unknown>, ["handle","user_id","sort_by","max_cursor","region","trim"], [], [], options);

  }

  /** Video Info */

  getV2TiktokVideo(params: GetV2TiktokVideoParams, options?: RequestOptions): Promise<GetV2TiktokVideoResponse> {

    return this.request<GetV2TiktokVideoResponse>("GET", "/v2/tiktok/video", params as unknown as Record<string, unknown>, ["url","get_transcript","region","trim","download_media","cache_max_age"], [], [], options);

  }

  /** Transcript */

  getV1TiktokVideoTranscript(params: GetV1TiktokVideoTranscriptParams, options?: RequestOptions): Promise<GetV1TiktokVideoTranscriptResponse> {

    return this.request<GetV1TiktokVideoTranscriptResponse>("GET", "/v1/tiktok/video/transcript", params as unknown as Record<string, unknown>, ["url","language","use_ai_as_fallback"], [], [], options);

  }

  /** Live */

  getV1TiktokUserLive(params: GetV1TiktokUserLiveParams, options?: RequestOptions): Promise<GetV1TiktokUserLiveResponse> {

    return this.request<GetV1TiktokUserLiveResponse>("GET", "/v1/tiktok/user/live", params as unknown as Record<string, unknown>, ["handle"], [], [], options);

  }

  /** Live Info */

  getV1TiktokLive(params: GetV1TiktokLiveParams, options?: RequestOptions): Promise<GetV1TiktokLiveResponse> {

    return this.request<GetV1TiktokLiveResponse>("GET", "/v1/tiktok/live", params as unknown as Record<string, unknown>, ["room_id","user_id"], [], [], options);

  }

  /** Comments */

  getV1TiktokVideoComments(params: GetV1TiktokVideoCommentsParams, options?: RequestOptions): Promise<GetV1TiktokVideoCommentsResponse> {

    return this.request<GetV1TiktokVideoCommentsResponse>("GET", "/v1/tiktok/video/comments", params as unknown as Record<string, unknown>, ["url","cursor","trim"], [], [], options);

  }

  /** Comment Replies */

  getV1TiktokVideoCommentReplies(params: GetV1TiktokVideoCommentRepliesParams, options?: RequestOptions): Promise<GetV1TiktokVideoCommentRepliesResponse> {

    return this.request<GetV1TiktokVideoCommentRepliesResponse>("GET", "/v1/tiktok/video/comment/replies", params as unknown as Record<string, unknown>, ["comment_id","url","cursor"], [], [], options);

  }

  /** Following */

  getV1TiktokUserFollowing(params: GetV1TiktokUserFollowingParams, options?: RequestOptions): Promise<GetV1TiktokUserFollowingResponse> {

    return this.request<GetV1TiktokUserFollowingResponse>("GET", "/v1/tiktok/user/following", params as unknown as Record<string, unknown>, ["handle","min_time","trim"], [], [], options);

  }

  /** Followers */

  getV1TiktokUserFollowers(params: GetV1TiktokUserFollowersParams = {}, options?: RequestOptions): Promise<GetV1TiktokUserFollowersResponse> {

    return this.request<GetV1TiktokUserFollowersResponse>("GET", "/v1/tiktok/user/followers", params as unknown as Record<string, unknown>, ["handle","user_id","min_time","trim"], [], [], options);

  }

  /** Search Users */

  getV1TiktokSearchUsers(params: GetV1TiktokSearchUsersParams, options?: RequestOptions): Promise<GetV1TiktokSearchUsersResponse> {

    return this.request<GetV1TiktokSearchUsersResponse>("GET", "/v1/tiktok/search/users", params as unknown as Record<string, unknown>, ["query","cursor","trim"], [], [], options);

  }

  /** Search Suggestions */

  getV1TiktokSearchSuggestions(params: GetV1TiktokSearchSuggestionsParams, options?: RequestOptions): Promise<GetV1TiktokSearchSuggestionsResponse> {

    return this.request<GetV1TiktokSearchSuggestionsResponse>("GET", "/v1/tiktok/search/suggestions", params as unknown as Record<string, unknown>, ["query","region"], [], [], options);

  }

  /** Search by Hashtag */

  getV1TiktokSearchHashtag(params: GetV1TiktokSearchHashtagParams, options?: RequestOptions): Promise<GetV1TiktokSearchHashtagResponse> {

    return this.request<GetV1TiktokSearchHashtagResponse>("GET", "/v1/tiktok/search/hashtag", params as unknown as Record<string, unknown>, ["hashtag","region","cursor","trim"], [], [], options);

  }

  /** Search by Keyword */

  getV1TiktokSearchKeyword(params: GetV1TiktokSearchKeywordParams, options?: RequestOptions): Promise<GetV1TiktokSearchKeywordResponse> {

    return this.request<GetV1TiktokSearchKeywordResponse>("GET", "/v1/tiktok/search/keyword", params as unknown as Record<string, unknown>, ["query","date_posted","sort_by","region","cursor","trim"], [], [], options);

  }

  /** Top Search */

  getV1TiktokSearchTop(params: GetV1TiktokSearchTopParams, options?: RequestOptions): Promise<GetV1TiktokSearchTopResponse> {

    return this.request<GetV1TiktokSearchTopResponse>("GET", "/v1/tiktok/search/top", params as unknown as Record<string, unknown>, ["query","publish_time","sort_by","region","cursor"], [], [], options);

  }

  /** Get popular creators */

  getV1TiktokCreatorsPopular(params: GetV1TiktokCreatorsPopularParams = {}, options?: RequestOptions): Promise<GetV1TiktokCreatorsPopularResponse> {

    return this.request<GetV1TiktokCreatorsPopularResponse>("GET", "/v1/tiktok/creators/popular", params as unknown as Record<string, unknown>, ["page","sortBy","followerCount","creatorCountry","audienceCountry"], [], [], options);

  }

  /** Get Song Details */

  getV1TiktokSong(params: GetV1TiktokSongParams, options?: RequestOptions): Promise<GetV1TiktokSongResponse> {

    return this.request<GetV1TiktokSongResponse>("GET", "/v1/tiktok/song", params as unknown as Record<string, unknown>, ["clipId"], [], [], options);

  }

  /** TikToks using Song */

  getV1TiktokSongVideos(params: GetV1TiktokSongVideosParams = {}, options?: RequestOptions): Promise<GetV1TiktokSongVideosResponse> {

    return this.request<GetV1TiktokSongVideosResponse>("GET", "/v1/tiktok/song/videos", params as unknown as Record<string, unknown>, ["clipId","cursor"], [], [], options);

  }

  /** Trending Feed */

  getV1TiktokGetTrendingFeed(params: GetV1TiktokGetTrendingFeedParams, options?: RequestOptions): Promise<GetV1TiktokGetTrendingFeedResponse> {

    return this.request<GetV1TiktokGetTrendingFeedResponse>("GET", "/v1/tiktok/get-trending-feed", params as unknown as Record<string, unknown>, ["region","trim"], [], [], options);

  }

  /** Shop Search */

  getV1TiktokShopSearch(params: GetV1TiktokShopSearchParams, options?: RequestOptions): Promise<GetV1TiktokShopSearchResponse> {

    return this.request<GetV1TiktokShopSearchResponse>("GET", "/v1/tiktok/shop/search", params as unknown as Record<string, unknown>, ["query","page","region"], [], [], options);

  }

  /** Shop Products */

  getV1TiktokShopProducts(params: GetV1TiktokShopProductsParams, options?: RequestOptions): Promise<GetV1TiktokShopProductsResponse> {

    return this.request<GetV1TiktokShopProductsResponse>("GET", "/v1/tiktok/shop/products", params as unknown as Record<string, unknown>, ["url","cursor","sort_by","region"], [], [], options);

  }

  /** Product Details */

  getV1TiktokProduct(params: GetV1TiktokProductParams, options?: RequestOptions): Promise<GetV1TiktokProductResponse> {

    return this.request<GetV1TiktokProductResponse>("GET", "/v1/tiktok/product", params as unknown as Record<string, unknown>, ["url","region"], [], [], options);

  }

  /** Product Reviews */

  getV1TiktokShopProductReviews(params: GetV1TiktokShopProductReviewsParams = {}, options?: RequestOptions): Promise<GetV1TiktokShopProductReviewsResponse> {

    return this.request<GetV1TiktokShopProductReviewsResponse>("GET", "/v1/tiktok/shop/product/reviews", params as unknown as Record<string, unknown>, ["url","product_id","region","page"], [], [], options);

  }

  /** User Showcase */

  getV1TiktokUserShowcase(params: GetV1TiktokUserShowcaseParams, options?: RequestOptions): Promise<GetV1TiktokUserShowcaseResponse> {

    return this.request<GetV1TiktokUserShowcaseResponse>("GET", "/v1/tiktok/user/showcase", params as unknown as Record<string, unknown>, ["handle","region","cursor"], [], [], options);

  }

  /** Profile */

  getV1InstagramProfile(params: GetV1InstagramProfileParams, options?: RequestOptions): Promise<GetV1InstagramProfileResponse> {

    return this.request<GetV1InstagramProfileResponse>("GET", "/v1/instagram/profile", params as unknown as Record<string, unknown>, ["handle","trim","cache_max_age"], [], [], options);

  }

  /** Basic Profile */

  getV1InstagramBasicProfile(params: GetV1InstagramBasicProfileParams = {}, options?: RequestOptions): Promise<GetV1InstagramBasicProfileResponse> {

    return this.request<GetV1InstagramBasicProfileResponse>("GET", "/v1/instagram/basic-profile", params as unknown as Record<string, unknown>, ["userId","cache_max_age"], [], [], options);

  }

  /** Posts */

  getV2InstagramUserPosts(params: GetV2InstagramUserPostsParams, options?: RequestOptions): Promise<GetV2InstagramUserPostsResponse> {

    return this.request<GetV2InstagramUserPostsResponse>("GET", "/v2/instagram/user/posts", params as unknown as Record<string, unknown>, ["handle","next_max_id","trim"], [], [], options);

  }

  /** User Tagged Posts */

  getV1InstagramUserTaggedPosts(params: GetV1InstagramUserTaggedPostsParams, options?: RequestOptions): Promise<GetV1InstagramUserTaggedPostsResponse> {

    return this.request<GetV1InstagramUserTaggedPostsResponse>("GET", "/v1/instagram/user/tagged-posts", params as unknown as Record<string, unknown>, ["user_id","cursor"], [], [], options);

  }

  /** Reels */

  getV1InstagramUserReels(params: GetV1InstagramUserReelsParams = {}, options?: RequestOptions): Promise<GetV1InstagramUserReelsResponse> {

    return this.request<GetV1InstagramUserReelsResponse>("GET", "/v1/instagram/user/reels", params as unknown as Record<string, unknown>, ["user_id","handle","max_id","trim"], [], [], options);

  }

  /** Post/Reel Info */

  getV1InstagramPost(params: GetV1InstagramPostParams, options?: RequestOptions): Promise<GetV1InstagramPostResponse> {

    return this.request<GetV1InstagramPostResponse>("GET", "/v1/instagram/post", params as unknown as Record<string, unknown>, ["url","region","trim","download_media","include_play_count","cache_max_age"], [], [], options);

  }

  /** Transcript */

  getV2InstagramMediaTranscript(params: GetV2InstagramMediaTranscriptParams, options?: RequestOptions): Promise<GetV2InstagramMediaTranscriptResponse> {

    return this.request<GetV2InstagramMediaTranscriptResponse>("GET", "/v2/instagram/media/transcript", params as unknown as Record<string, unknown>, ["url","cache_max_age"], [], [], options);

  }

  /** Search Instagram */

  getV1InstagramSearch(params: GetV1InstagramSearchParams, options?: RequestOptions): Promise<GetV1InstagramSearchResponse> {

    return this.request<GetV1InstagramSearchResponse>("GET", "/v1/instagram/search", params as unknown as Record<string, unknown>, ["query"], [], [], options);

  }

  /** Popular Search */

  getV1InstagramSearchPopular(params: GetV1InstagramSearchPopularParams, options?: RequestOptions): Promise<GetV1InstagramSearchPopularResponse> {

    return this.request<GetV1InstagramSearchPopularResponse>("GET", "/v1/instagram/search/popular", params as unknown as Record<string, unknown>, ["query","cursor"], [], [], options);

  }

  /** Search Hashtag Posts */

  getV1InstagramSearchHashtag(params: GetV1InstagramSearchHashtagParams, options?: RequestOptions): Promise<GetV1InstagramSearchHashtagResponse> {

    return this.request<GetV1InstagramSearchHashtagResponse>("GET", "/v1/instagram/search/hashtag", params as unknown as Record<string, unknown>, ["hashtag","date_posted","media_type","cursor"], [], [], options);

  }

  /** Search Instagram Profiles */

  getV1InstagramSearchProfiles(params: GetV1InstagramSearchProfilesParams, options?: RequestOptions): Promise<GetV1InstagramSearchProfilesResponse> {

    return this.request<GetV1InstagramSearchProfilesResponse>("GET", "/v1/instagram/search/profiles", params as unknown as Record<string, unknown>, ["query","cursor"], [], [], options);

  }

  /** Search Reels */

  getV2InstagramReelsSearch(params: GetV2InstagramReelsSearchParams, options?: RequestOptions): Promise<GetV2InstagramReelsSearchResponse> {

    return this.request<GetV2InstagramReelsSearchResponse>("GET", "/v2/instagram/reels/search", params as unknown as Record<string, unknown>, ["query","date_posted","page"], [], [], options);

  }

  /** Get Reels By Audio Id */

  getV1InstagramAudioReels(params: GetV1InstagramAudioReelsParams, options?: RequestOptions): Promise<GetV1InstagramAudioReelsResponse> {

    return this.request<GetV1InstagramAudioReelsResponse>("GET", "/v1/instagram/audio/reels", params as unknown as Record<string, unknown>, ["audio_id","cursor"], [], [], options);

  }

  /** Trending Reels */

  getV1InstagramReelsTrending(options?: RequestOptions): Promise<GetV1InstagramReelsTrendingResponse> {

    return this.request<GetV1InstagramReelsTrendingResponse>("GET", "/v1/instagram/reels/trending", undefined, [], [], [], options);

  }

  /** Comments */

  getV2InstagramPostComments(params: GetV2InstagramPostCommentsParams, options?: RequestOptions): Promise<GetV2InstagramPostCommentsResponse> {

    return this.request<GetV2InstagramPostCommentsResponse>("GET", "/v2/instagram/post/comments", params as unknown as Record<string, unknown>, ["url","cursor","include_replies"], [], [], options);

  }

  /** Comment Replies */

  getV1InstagramPostCommentReplies(params: GetV1InstagramPostCommentRepliesParams, options?: RequestOptions): Promise<GetV1InstagramPostCommentRepliesResponse> {

    return this.request<GetV1InstagramPostCommentRepliesResponse>("GET", "/v1/instagram/post/comment/replies", params as unknown as Record<string, unknown>, ["url","comment_id","cursor"], [], [], options);

  }

  /** Story Highlights */

  getV1InstagramUserHighlights(params: GetV1InstagramUserHighlightsParams = {}, options?: RequestOptions): Promise<GetV1InstagramUserHighlightsResponse> {

    return this.request<GetV1InstagramUserHighlightsResponse>("GET", "/v1/instagram/user/highlights", params as unknown as Record<string, unknown>, ["user_id","handle"], [], [], options);

  }

  /** Highlights Details */

  getV1InstagramUserHighlightDetail(params: GetV1InstagramUserHighlightDetailParams = {}, options?: RequestOptions): Promise<GetV1InstagramUserHighlightDetailResponse> {

    return this.request<GetV1InstagramUserHighlightDetailResponse>("GET", "/v1/instagram/user/highlight/detail", params as unknown as Record<string, unknown>, ["id"], [], [], options);

  }

  /** Profile Post Count */

  getV1InstagramProfilePostCount(params: GetV1InstagramProfilePostCountParams, options?: RequestOptions): Promise<GetV1InstagramProfilePostCountResponse> {

    return this.request<GetV1InstagramProfilePostCountResponse>("GET", "/v1/instagram/profile/post-count", params as unknown as Record<string, unknown>, ["handle"], [], [], options);

  }

  /** Embed HTML */

  getV1InstagramUserEmbed(params: GetV1InstagramUserEmbedParams, options?: RequestOptions): Promise<GetV1InstagramUserEmbedResponse> {

    return this.request<GetV1InstagramUserEmbedResponse>("GET", "/v1/instagram/user/embed", params as unknown as Record<string, unknown>, ["handle"], [], [], options);

  }

  /** Channel Details */

  getV1TelegramChannel(params: GetV1TelegramChannelParams, options?: RequestOptions): Promise<GetV1TelegramChannelResponse> {

    return this.request<GetV1TelegramChannelResponse>("GET", "/v1/telegram/channel", params as unknown as Record<string, unknown>, ["handle","cache_max_age"], [], [], options);

  }

  /** Channel Posts */

  getV1TelegramChannelPosts(params: GetV1TelegramChannelPostsParams, options?: RequestOptions): Promise<GetV1TelegramChannelPostsResponse> {

    return this.request<GetV1TelegramChannelPostsResponse>("GET", "/v1/telegram/channel/posts", params as unknown as Record<string, unknown>, ["handle","cursor","cache_max_age"], [], [], options);

  }

  /** Post Details */

  getV1TelegramPost(params: GetV1TelegramPostParams, options?: RequestOptions): Promise<GetV1TelegramPostResponse> {

    return this.request<GetV1TelegramPostResponse>("GET", "/v1/telegram/post", params as unknown as Record<string, unknown>, ["url","cache_max_age"], [], [], options);

  }

  /** Channel Details */

  getV1YoutubeChannel(params: GetV1YoutubeChannelParams = {}, options?: RequestOptions): Promise<GetV1YoutubeChannelResponse> {

    return this.request<GetV1YoutubeChannelResponse>("GET", "/v1/youtube/channel", params as unknown as Record<string, unknown>, ["channelId","handle","url","cache_max_age"], [], [], options);

  }

  /** Channel Videos */

  getV1YoutubeChannelVideos(params: GetV1YoutubeChannelVideosParams = {}, options?: RequestOptions): Promise<GetV1YoutubeChannelVideosResponse> {

    return this.request<GetV1YoutubeChannelVideosResponse>("GET", "/v1/youtube/channel-videos", params as unknown as Record<string, unknown>, ["channelId","handle","sort","continuationToken","is_paid_promotions","includeExtras"], [], [], options);

  }

  /** Channel Playlists */

  getV1YoutubeChannelPlaylists(params: GetV1YoutubeChannelPlaylistsParams = {}, options?: RequestOptions): Promise<GetV1YoutubeChannelPlaylistsResponse> {

    return this.request<GetV1YoutubeChannelPlaylistsResponse>("GET", "/v1/youtube/channel/playlists", params as unknown as Record<string, unknown>, ["channelId","handle","continuationToken"], [], [], options);

  }

  /** Channel Lives */

  getV1YoutubeChannelLives(params: GetV1YoutubeChannelLivesParams = {}, options?: RequestOptions): Promise<GetV1YoutubeChannelLivesResponse> {

    return this.request<GetV1YoutubeChannelLivesResponse>("GET", "/v1/youtube/channel/lives", params as unknown as Record<string, unknown>, ["channelId","handle","continuationToken"], [], [], options);

  }

  /** Channel Community Posts */

  getV1YoutubeChannelCommunityPosts(params: GetV1YoutubeChannelCommunityPostsParams = {}, options?: RequestOptions): Promise<GetV1YoutubeChannelCommunityPostsResponse> {

    return this.request<GetV1YoutubeChannelCommunityPostsResponse>("GET", "/v1/youtube/channel/community-posts", params as unknown as Record<string, unknown>, ["channelId","handle","continuationToken"], [], [], options);

  }

  /** Channel Shorts */

  getV1YoutubeChannelShorts(params: GetV1YoutubeChannelShortsParams = {}, options?: RequestOptions): Promise<GetV1YoutubeChannelShortsResponse> {

    return this.request<GetV1YoutubeChannelShortsResponse>("GET", "/v1/youtube/channel/shorts", params as unknown as Record<string, unknown>, ["handle","channelId","sort","continuationToken"], [], [], options);

  }

  /** Video/Short Details */

  getV1YoutubeVideo(params: GetV1YoutubeVideoParams, options?: RequestOptions): Promise<GetV1YoutubeVideoResponse> {

    return this.request<GetV1YoutubeVideoResponse>("GET", "/v1/youtube/video", params as unknown as Record<string, unknown>, ["url","language","cache_max_age"], [], [], options);

  }

  /** Transcript */

  getV1YoutubeVideoTranscript(params: GetV1YoutubeVideoTranscriptParams, options?: RequestOptions): Promise<GetV1YoutubeVideoTranscriptResponse> {

    return this.request<GetV1YoutubeVideoTranscriptResponse>("GET", "/v1/youtube/video/transcript", params as unknown as Record<string, unknown>, ["url","language","cache_max_age"], [], [], options);

  }

  /** Video Sponsors */

  getV1YoutubeVideoSponsors(params: GetV1YoutubeVideoSponsorsParams, options?: RequestOptions): Promise<GetV1YoutubeVideoSponsorsResponse> {

    return this.request<GetV1YoutubeVideoSponsorsResponse>("GET", "/v1/youtube/video/sponsors", params as unknown as Record<string, unknown>, ["url","language"], [], [], options);

  }

  /** Search */

  getV1YoutubeSearch(params: GetV1YoutubeSearchParams, options?: RequestOptions): Promise<GetV1YoutubeSearchResponse> {

    return this.request<GetV1YoutubeSearchResponse>("GET", "/v1/youtube/search", params as unknown as Record<string, unknown>, ["query","uploadDate","sortBy","type","duration","region","continuationToken","includeExtras"], [], [], options);

  }

  /** Search Typeahead */

  getV1YoutubeSearchTypeahead(params: GetV1YoutubeSearchTypeaheadParams, options?: RequestOptions): Promise<GetV1YoutubeSearchTypeaheadResponse> {

    return this.request<GetV1YoutubeSearchTypeaheadResponse>("GET", "/v1/youtube/search/typeahead", params as unknown as Record<string, unknown>, ["query"], [], [], options);

  }

  /** Search by Hashtag */

  getV1YoutubeSearchHashtag(params: GetV1YoutubeSearchHashtagParams, options?: RequestOptions): Promise<GetV1YoutubeSearchHashtagResponse> {

    return this.request<GetV1YoutubeSearchHashtagResponse>("GET", "/v1/youtube/search/hashtag", params as unknown as Record<string, unknown>, ["hashtag","continuationToken","type"], [], [], options);

  }

  /** Comments */

  getV1YoutubeVideoComments(params: GetV1YoutubeVideoCommentsParams, options?: RequestOptions): Promise<GetV1YoutubeVideoCommentsResponse> {

    return this.request<GetV1YoutubeVideoCommentsResponse>("GET", "/v1/youtube/video/comments", params as unknown as Record<string, unknown>, ["url","continuationToken","order"], [], [], options);

  }

  /** Comment Replies */

  getV1YoutubeVideoCommentReplies(params: GetV1YoutubeVideoCommentRepliesParams, options?: RequestOptions): Promise<GetV1YoutubeVideoCommentRepliesResponse> {

    return this.request<GetV1YoutubeVideoCommentRepliesResponse>("GET", "/v1/youtube/video/comment/replies", params as unknown as Record<string, unknown>, ["continuationToken"], [], [], options);

  }

  /** Trending Shorts */

  getV1YoutubeShortsTrending(options?: RequestOptions): Promise<GetV1YoutubeShortsTrendingResponse> {

    return this.request<GetV1YoutubeShortsTrendingResponse>("GET", "/v1/youtube/shorts/trending", undefined, [], [], [], options);

  }

  /** Playlist */

  getV1YoutubePlaylist(params: GetV1YoutubePlaylistParams, options?: RequestOptions): Promise<GetV1YoutubePlaylistResponse> {

    return this.request<GetV1YoutubePlaylistResponse>("GET", "/v1/youtube/playlist", params as unknown as Record<string, unknown>, ["playlist_id"], [], [], options);

  }

  /** Community Post Details */

  getV1YoutubeCommunityPost(params: GetV1YoutubeCommunityPostParams, options?: RequestOptions): Promise<GetV1YoutubeCommunityPostResponse> {

    return this.request<GetV1YoutubeCommunityPostResponse>("GET", "/v1/youtube/community-post", params as unknown as Record<string, unknown>, ["url"], [], [], options);

  }

  /** Search */

  getV1RumbleSearch(params: GetV1RumbleSearchParams, options?: RequestOptions): Promise<GetV1RumbleSearchResponse> {

    return this.request<GetV1RumbleSearchResponse>("GET", "/v1/rumble/search", params as unknown as Record<string, unknown>, ["query","cursor"], [], [], options);

  }

  /** Channel Videos */

  getV1RumbleChannelVideos(params: GetV1RumbleChannelVideosParams = {}, options?: RequestOptions): Promise<GetV1RumbleChannelVideosResponse> {

    return this.request<GetV1RumbleChannelVideosResponse>("GET", "/v1/rumble/channel/videos", params as unknown as Record<string, unknown>, ["handle","url","cursor"], [], [], options);

  }

  /** Video */

  getV1RumbleVideo(params: GetV1RumbleVideoParams, options?: RequestOptions): Promise<GetV1RumbleVideoResponse> {

    return this.request<GetV1RumbleVideoResponse>("GET", "/v1/rumble/video", params as unknown as Record<string, unknown>, ["url"], [], [], options);

  }

  /** Transcript */

  getV1RumbleVideoTranscript(params: GetV1RumbleVideoTranscriptParams, options?: RequestOptions): Promise<GetV1RumbleVideoTranscriptResponse> {

    return this.request<GetV1RumbleVideoTranscriptResponse>("GET", "/v1/rumble/video/transcript", params as unknown as Record<string, unknown>, ["url"], [], [], options);

  }

  /** Comments */

  getV1RumbleVideoComments(params: GetV1RumbleVideoCommentsParams, options?: RequestOptions): Promise<GetV1RumbleVideoCommentsResponse> {

    return this.request<GetV1RumbleVideoCommentsResponse>("GET", "/v1/rumble/video/comments", params as unknown as Record<string, unknown>, ["url"], [], [], options);

  }

  /** Person's Profile */

  getV1LinkedinProfile(params: GetV1LinkedinProfileParams, options?: RequestOptions): Promise<GetV1LinkedinProfileResponse> {

    return this.request<GetV1LinkedinProfileResponse>("GET", "/v1/linkedin/profile", params as unknown as Record<string, unknown>, ["url"], [], [], options);

  }

  /** Company Page */

  getV1LinkedinCompany(params: GetV1LinkedinCompanyParams, options?: RequestOptions): Promise<GetV1LinkedinCompanyResponse> {

    return this.request<GetV1LinkedinCompanyResponse>("GET", "/v1/linkedin/company", params as unknown as Record<string, unknown>, ["url"], [], [], options);

  }

  /** Company Posts */

  getV1LinkedinCompanyPosts(params: GetV1LinkedinCompanyPostsParams, options?: RequestOptions): Promise<GetV1LinkedinCompanyPostsResponse> {

    return this.request<GetV1LinkedinCompanyPostsResponse>("GET", "/v1/linkedin/company/posts", params as unknown as Record<string, unknown>, ["url","page"], [], [], options);

  }

  /** Search Posts */

  getV1LinkedinSearchPosts(params: GetV1LinkedinSearchPostsParams, options?: RequestOptions): Promise<GetV1LinkedinSearchPostsResponse> {

    return this.request<GetV1LinkedinSearchPostsResponse>("GET", "/v1/linkedin/search/posts", params as unknown as Record<string, unknown>, ["query","date_posted","cursor"], [], [], options);

  }

  /** Post */

  getV1LinkedinPost(params: GetV1LinkedinPostParams, options?: RequestOptions): Promise<GetV1LinkedinPostResponse> {

    return this.request<GetV1LinkedinPostResponse>("GET", "/v1/linkedin/post", params as unknown as Record<string, unknown>, ["url"], [], [], options);

  }

  /** Post Transcript */

  getV1LinkedinPostTranscript(params: GetV1LinkedinPostTranscriptParams, options?: RequestOptions): Promise<GetV1LinkedinPostTranscriptResponse> {

    return this.request<GetV1LinkedinPostTranscriptResponse>("GET", "/v1/linkedin/post/transcript", params as unknown as Record<string, unknown>, ["url"], [], [], options);

  }

  /** Profile */

  getV1FacebookProfile(params: GetV1FacebookProfileParams, options?: RequestOptions): Promise<GetV1FacebookProfileResponse> {

    return this.request<GetV1FacebookProfileResponse>("GET", "/v1/facebook/profile", params as unknown as Record<string, unknown>, ["url","get_business_hours","include_gated_profile","cache_max_age"], [], [], options);

  }

  /** Profile Reels */

  getV1FacebookProfileReels(params: GetV1FacebookProfileReelsParams, options?: RequestOptions): Promise<GetV1FacebookProfileReelsResponse> {

    return this.request<GetV1FacebookProfileReelsResponse>("GET", "/v1/facebook/profile/reels", params as unknown as Record<string, unknown>, ["url","next_page_id","cursor"], [], [], options);

  }

  /** Profile Photos */

  getV1FacebookProfilePhotos(params: GetV1FacebookProfilePhotosParams, options?: RequestOptions): Promise<GetV1FacebookProfilePhotosResponse> {

    return this.request<GetV1FacebookProfilePhotosResponse>("GET", "/v1/facebook/profile/photos", params as unknown as Record<string, unknown>, ["url","next_page_id","cursor"], [], [], options);

  }

  /** Profile Posts */

  getV1FacebookProfilePosts(params: GetV1FacebookProfilePostsParams = {}, options?: RequestOptions): Promise<GetV1FacebookProfilePostsResponse> {

    return this.request<GetV1FacebookProfilePostsResponse>("GET", "/v1/facebook/profile/posts", params as unknown as Record<string, unknown>, ["url","pageId","cursor"], [], [], options);

  }

  /** Profile Events */

  getV1FacebookProfileEvents(params: GetV1FacebookProfileEventsParams, options?: RequestOptions): Promise<GetV1FacebookProfileEventsResponse> {

    return this.request<GetV1FacebookProfileEventsResponse>("GET", "/v1/facebook/profile/events", params as unknown as Record<string, unknown>, ["url","cursor"], [], [], options);

  }

  /** Post */

  getV1FacebookPost(params: GetV1FacebookPostParams, options?: RequestOptions): Promise<GetV1FacebookPostResponse> {

    return this.request<GetV1FacebookPostResponse>("GET", "/v1/facebook/post", params as unknown as Record<string, unknown>, ["url","cache_max_age"], [], [], options);

  }

  /** Transcript */

  getV1FacebookPostTranscript(params: GetV1FacebookPostTranscriptParams, options?: RequestOptions): Promise<GetV1FacebookPostTranscriptResponse> {

    return this.request<GetV1FacebookPostTranscriptResponse>("GET", "/v1/facebook/post/transcript", params as unknown as Record<string, unknown>, ["url","cache_max_age"], [], [], options);

  }

  /** Comments */

  getV1FacebookPostComments(params: GetV1FacebookPostCommentsParams = {}, options?: RequestOptions): Promise<GetV1FacebookPostCommentsResponse> {

    return this.request<GetV1FacebookPostCommentsResponse>("GET", "/v1/facebook/post/comments", params as unknown as Record<string, unknown>, ["url","feedback_id","cursor"], [], [], options);

  }

  /** Comment Replies */

  getV1FacebookPostCommentReplies(params: GetV1FacebookPostCommentRepliesParams, options?: RequestOptions): Promise<GetV1FacebookPostCommentRepliesResponse> {

    return this.request<GetV1FacebookPostCommentRepliesResponse>("GET", "/v1/facebook/post/comment/replies", params as unknown as Record<string, unknown>, ["feedback_id","expansion_token","cursor"], [], [], options);

  }

  /** Facebook Group Info */

  getV1FacebookGroup(params: GetV1FacebookGroupParams = {}, options?: RequestOptions): Promise<GetV1FacebookGroupResponse> {

    return this.request<GetV1FacebookGroupResponse>("GET", "/v1/facebook/group", params as unknown as Record<string, unknown>, ["url","group_id"], [], [], options);

  }

  /** Facebook Group Posts */

  getV1FacebookGroupPosts(params: GetV1FacebookGroupPostsParams = {}, options?: RequestOptions): Promise<GetV1FacebookGroupPostsResponse> {

    return this.request<GetV1FacebookGroupPostsResponse>("GET", "/v1/facebook/group/posts", params as unknown as Record<string, unknown>, ["url","group_id","sort_by","cursor"], [], [], options);

  }

  /** User */

  getV1GithubUser(params: GetV1GithubUserParams = {}, options?: RequestOptions): Promise<GetV1GithubUserResponse> {

    return this.request<GetV1GithubUserResponse>("GET", "/v1/github/user", params as unknown as Record<string, unknown>, ["handle","url"], [], [], options);

  }

  /** Repositories */

  getV1GithubUserRepositories(params: GetV1GithubUserRepositoriesParams = {}, options?: RequestOptions): Promise<GetV1GithubUserRepositoriesResponse> {

    return this.request<GetV1GithubUserRepositoriesResponse>("GET", "/v1/github/user/repositories", params as unknown as Record<string, unknown>, ["handle","url","type","sort","direction","cursor"], [], [], options);

  }

  /** Pull Requests */

  getV1GithubUserPullRequests(params: GetV1GithubUserPullRequestsParams, options?: RequestOptions): Promise<GetV1GithubUserPullRequestsResponse> {

    return this.request<GetV1GithubUserPullRequestsResponse>("GET", "/v1/github/user/pull-requests", params as unknown as Record<string, unknown>, ["handle","since","until","cursor"], [], [], options);

  }

  /** Activity */

  getV1GithubUserActivity(params: GetV1GithubUserActivityParams = {}, options?: RequestOptions): Promise<GetV1GithubUserActivityResponse> {

    return this.request<GetV1GithubUserActivityResponse>("GET", "/v1/github/user/activity", params as unknown as Record<string, unknown>, ["handle","url","year","cursor"], [], [], options);

  }

  /** Followers */

  getV1GithubUserFollowers(params: GetV1GithubUserFollowersParams = {}, options?: RequestOptions): Promise<GetV1GithubUserFollowersResponse> {

    return this.request<GetV1GithubUserFollowersResponse>("GET", "/v1/github/user/followers", params as unknown as Record<string, unknown>, ["handle","url","cursor"], [], [], options);

  }

  /** Following */

  getV1GithubUserFollowing(params: GetV1GithubUserFollowingParams = {}, options?: RequestOptions): Promise<GetV1GithubUserFollowingResponse> {

    return this.request<GetV1GithubUserFollowingResponse>("GET", "/v1/github/user/following", params as unknown as Record<string, unknown>, ["handle","url","cursor"], [], [], options);

  }

  /** Contributions */

  getV1GithubUserContributions(params: GetV1GithubUserContributionsParams = {}, options?: RequestOptions): Promise<GetV1GithubUserContributionsResponse> {

    return this.request<GetV1GithubUserContributionsResponse>("GET", "/v1/github/user/contributions", params as unknown as Record<string, unknown>, ["handle","url","year"], [], [], options);

  }

  /** Repository */

  getV1GithubRepository(params: GetV1GithubRepositoryParams, options?: RequestOptions): Promise<GetV1GithubRepositoryResponse> {

    return this.request<GetV1GithubRepositoryResponse>("GET", "/v1/github/repository", params as unknown as Record<string, unknown>, ["url"], [], [], options);

  }

  /** Trending Repositories */

  getV1GithubTrendingRepositories(params: GetV1GithubTrendingRepositoriesParams = {}, options?: RequestOptions): Promise<GetV1GithubTrendingRepositoriesResponse> {

    return this.request<GetV1GithubTrendingRepositoriesResponse>("GET", "/v1/github/trending/repositories", params as unknown as Record<string, unknown>, ["language","since","spoken_language_code"], [], [], options);

  }

  /** Trending Developers */

  getV1GithubTrendingDevelopers(params: GetV1GithubTrendingDevelopersParams = {}, options?: RequestOptions): Promise<GetV1GithubTrendingDevelopersResponse> {

    return this.request<GetV1GithubTrendingDevelopersResponse>("GET", "/v1/github/trending/developers", params as unknown as Record<string, unknown>, ["language","since"], [], [], options);

  }

  /** Marketplace Location Search */

  getV1FacebookMarketplaceLocationSearch(params: GetV1FacebookMarketplaceLocationSearchParams, options?: RequestOptions): Promise<GetV1FacebookMarketplaceLocationSearchResponse> {

    return this.request<GetV1FacebookMarketplaceLocationSearchResponse>("GET", "/v1/facebook/marketplace/location/search", params as unknown as Record<string, unknown>, ["query"], [], [], options);

  }

  /** Marketplace Search */

  getV1FacebookMarketplaceSearch(params: GetV1FacebookMarketplaceSearchParams, options?: RequestOptions): Promise<GetV1FacebookMarketplaceSearchResponse> {

    return this.request<GetV1FacebookMarketplaceSearchResponse>("GET", "/v1/facebook/marketplace/search", params as unknown as Record<string, unknown>, ["query","category_id","lat","lng","radius_km","min_price","max_price","count","sort_by","delivery_method","condition","date_listed","availability","cursor"], [], [], options);

  }

  /** Marketplace Item */

  getV1FacebookMarketplaceItem(params: GetV1FacebookMarketplaceItemParams = {}, options?: RequestOptions): Promise<GetV1FacebookMarketplaceItemResponse> {

    return this.request<GetV1FacebookMarketplaceItemResponse>("GET", "/v1/facebook/marketplace/item", params as unknown as Record<string, unknown>, ["id","url"], [], [], options);

  }

  /** Search Events */

  getV1FacebookEventsSearch(params: GetV1FacebookEventsSearchParams, options?: RequestOptions): Promise<GetV1FacebookEventsSearchResponse> {

    return this.request<GetV1FacebookEventsSearchResponse>("GET", "/v1/facebook/events/search", params as unknown as Record<string, unknown>, ["query","cursor"], [], [], options);

  }

  /** Events */

  getV1FacebookEvents(params: GetV1FacebookEventsParams, options?: RequestOptions): Promise<GetV1FacebookEventsResponse> {

    return this.request<GetV1FacebookEventsResponse>("GET", "/v1/facebook/events", params as unknown as Record<string, unknown>, ["url","time","cursor"], [], [], options);

  }

  /** Event Details */

  getV1FacebookEventDetails(params: GetV1FacebookEventDetailsParams = {}, options?: RequestOptions): Promise<GetV1FacebookEventDetailsResponse> {

    return this.request<GetV1FacebookEventDetailsResponse>("GET", "/v1/facebook/event/details", params as unknown as Record<string, unknown>, ["id","url"], [], [], options);

  }

  /** Ad Details */

  getV1FacebookAdLibraryAd(params: GetV1FacebookAdLibraryAdParams = {}, options?: RequestOptions): Promise<GetV1FacebookAdLibraryAdResponse> {

    return this.request<GetV1FacebookAdLibraryAdResponse>("GET", "/v1/facebook/adLibrary/ad", params as unknown as Record<string, unknown>, ["id","url","trim","cache_max_age"], [], [], options);

  }

  /** Ad Transcript */

  getV1FacebookAdLibraryAdTranscript(params: GetV1FacebookAdLibraryAdTranscriptParams = {}, options?: RequestOptions): Promise<GetV1FacebookAdLibraryAdTranscriptResponse> {

    return this.request<GetV1FacebookAdLibraryAdTranscriptResponse>("GET", "/v1/facebook/adLibrary/ad/transcript", params as unknown as Record<string, unknown>, ["id","url","cache_max_age"], [], [], options);

  }

  /** Search */

  getV1FacebookAdLibrarySearchAds(params: GetV1FacebookAdLibrarySearchAdsParams, options?: RequestOptions): Promise<GetV1FacebookAdLibrarySearchAdsResponse> {

    return this.request<GetV1FacebookAdLibrarySearchAdsResponse>("GET", "/v1/facebook/adLibrary/search/ads", params as unknown as Record<string, unknown>, ["query","sort_by","search_type","ad_type","country","language","status","media_type","start_date","end_date","cursor","trim"], [], [], options);

  }

  /** Search */

  postV1FacebookAdLibrarySearchAds(params: PostV1FacebookAdLibrarySearchAdsParams, options?: RequestOptions): Promise<PostV1FacebookAdLibrarySearchAdsResponse> {

    return this.request<PostV1FacebookAdLibrarySearchAdsResponse>("POST", "/v1/facebook/adLibrary/search/ads", params as unknown as Record<string, unknown>, [], ["query","sort_by","search_type","ad_type","country","language","status","media_type","start_date","end_date","cursor","trim"], [], options);

  }

  /** Company Ads */

  getV1FacebookAdLibraryCompanyAds(params: GetV1FacebookAdLibraryCompanyAdsParams = {}, options?: RequestOptions): Promise<GetV1FacebookAdLibraryCompanyAdsResponse> {

    return this.request<GetV1FacebookAdLibraryCompanyAdsResponse>("GET", "/v1/facebook/adLibrary/company/ads", params as unknown as Record<string, unknown>, ["pageId","companyName","country","status","media_type","language","sort_by","start_date","end_date","cursor","trim"], [], [], options);

  }

  /** Company Ads */

  postV1FacebookAdLibraryCompanyAds(params: PostV1FacebookAdLibraryCompanyAdsParams = {}, options?: RequestOptions): Promise<PostV1FacebookAdLibraryCompanyAdsResponse> {

    return this.request<PostV1FacebookAdLibraryCompanyAdsResponse>("POST", "/v1/facebook/adLibrary/company/ads", params as unknown as Record<string, unknown>, [], ["pageId","companyName","country","status","media_type","language","sort_by","start_date","end_date","cursor","trim"], [], options);

  }

  /** Search for Companies */

  getV1FacebookAdLibrarySearchCompanies(params: GetV1FacebookAdLibrarySearchCompaniesParams, options?: RequestOptions): Promise<GetV1FacebookAdLibrarySearchCompaniesResponse> {

    return this.request<GetV1FacebookAdLibrarySearchCompaniesResponse>("GET", "/v1/facebook/adLibrary/search/companies", params as unknown as Record<string, unknown>, ["query"], [], [], options);

  }

  /** Ad Library Search */

  getV1TiktokAdLibrarySearch(params: GetV1TiktokAdLibrarySearchParams = {}, options?: RequestOptions): Promise<GetV1TiktokAdLibrarySearchResponse> {

    return this.request<GetV1TiktokAdLibrarySearchResponse>("GET", "/v1/tiktok/ad-library/search", params as unknown as Record<string, unknown>, ["query","advertiser_name","cursor"], [], [], options);

  }

  /** Ad Library Ad */

  getV1TiktokAdLibraryAd(params: GetV1TiktokAdLibraryAdParams, options?: RequestOptions): Promise<GetV1TiktokAdLibraryAdResponse> {

    return this.request<GetV1TiktokAdLibraryAdResponse>("GET", "/v1/tiktok/ad-library/ad", params as unknown as Record<string, unknown>, ["ad_id"], [], [], options);

  }

  /** Company Ads */

  getV1GoogleCompanyAds(params: GetV1GoogleCompanyAdsParams = {}, options?: RequestOptions): Promise<GetV1GoogleCompanyAdsResponse> {

    return this.request<GetV1GoogleCompanyAdsResponse>("GET", "/v1/google/company/ads", params as unknown as Record<string, unknown>, ["domain","advertiser_id","topic","region","start_date","end_date","platform","format","get_ad_details","cursor"], [], [], options);

  }

  /** Ad Details */

  getV1GoogleAd(params: GetV1GoogleAdParams, options?: RequestOptions): Promise<GetV1GoogleAdResponse> {

    return this.request<GetV1GoogleAdResponse>("GET", "/v1/google/ad", params as unknown as Record<string, unknown>, ["url","cache_max_age"], [], [], options);

  }

  /** Advertiser Search */

  getV1GoogleAdLibraryAdvertisersSearch(params: GetV1GoogleAdLibraryAdvertisersSearchParams, options?: RequestOptions): Promise<GetV1GoogleAdLibraryAdvertisersSearchResponse> {

    return this.request<GetV1GoogleAdLibraryAdvertisersSearchResponse>("GET", "/v1/google/adLibrary/advertisers/search", params as unknown as Record<string, unknown>, ["query","region"], [], [], options);

  }

  /** Search Ads */

  getV1LinkedinAdsSearch(params: GetV1LinkedinAdsSearchParams = {}, options?: RequestOptions): Promise<GetV1LinkedinAdsSearchResponse> {

    return this.request<GetV1LinkedinAdsSearchResponse>("GET", "/v1/linkedin/ads/search", params as unknown as Record<string, unknown>, ["company","keyword","companyId","countries","startDate","endDate","paginationToken"], [], [], options);

  }

  /** Ad Details */

  getV1LinkedinAd(params: GetV1LinkedinAdParams, options?: RequestOptions): Promise<GetV1LinkedinAdResponse> {

    return this.request<GetV1LinkedinAdResponse>("GET", "/v1/linkedin/ad", params as unknown as Record<string, unknown>, ["url"], [], [], options);

  }

  /** Profile */

  getV1TwitterProfile(params: GetV1TwitterProfileParams, options?: RequestOptions): Promise<GetV1TwitterProfileResponse> {

    return this.request<GetV1TwitterProfileResponse>("GET", "/v1/twitter/profile", params as unknown as Record<string, unknown>, ["handle","cache_max_age"], [], [], options);

  }

  /** User Tweets */

  getV1TwitterUserTweets(params: GetV1TwitterUserTweetsParams, options?: RequestOptions): Promise<GetV1TwitterUserTweetsResponse> {

    return this.request<GetV1TwitterUserTweetsResponse>("GET", "/v1/twitter/user-tweets", params as unknown as Record<string, unknown>, ["handle","trim"], [], [], options);

  }

  /** Tweet Details */

  getV1TwitterTweet(params: GetV1TwitterTweetParams, options?: RequestOptions): Promise<GetV1TwitterTweetResponse> {

    return this.request<GetV1TwitterTweetResponse>("GET", "/v1/twitter/tweet", params as unknown as Record<string, unknown>, ["url","trim","cache_max_age"], [], [], options);

  }

  /** Transcript */

  getV1TwitterTweetTranscript(params: GetV1TwitterTweetTranscriptParams, options?: RequestOptions): Promise<GetV1TwitterTweetTranscriptResponse> {

    return this.request<GetV1TwitterTweetTranscriptResponse>("GET", "/v1/twitter/tweet/transcript", params as unknown as Record<string, unknown>, ["url","cache_max_age"], [], [], options);

  }

  /** Community */

  getV1TwitterCommunity(params: GetV1TwitterCommunityParams, options?: RequestOptions): Promise<GetV1TwitterCommunityResponse> {

    return this.request<GetV1TwitterCommunityResponse>("GET", "/v1/twitter/community", params as unknown as Record<string, unknown>, ["url"], [], [], options);

  }

  /** Community Tweets */

  getV1TwitterCommunityTweets(params: GetV1TwitterCommunityTweetsParams, options?: RequestOptions): Promise<GetV1TwitterCommunityTweetsResponse> {

    return this.request<GetV1TwitterCommunityTweetsResponse>("GET", "/v1/twitter/community/tweets", params as unknown as Record<string, unknown>, ["url"], [], [], options);

  }

  /** Subreddit Details */

  getV1RedditSubredditDetails(params: GetV1RedditSubredditDetailsParams = {}, options?: RequestOptions): Promise<GetV1RedditSubredditDetailsResponse> {

    return this.request<GetV1RedditSubredditDetailsResponse>("GET", "/v1/reddit/subreddit/details", params as unknown as Record<string, unknown>, ["subreddit","url","cache_max_age"], [], [], options);

  }

  /** Subreddit Posts */

  getV1RedditSubreddit(params: GetV1RedditSubredditParams, options?: RequestOptions): Promise<GetV1RedditSubredditResponse> {

    return this.request<GetV1RedditSubredditResponse>("GET", "/v1/reddit/subreddit", params as unknown as Record<string, unknown>, ["subreddit","timeframe","sort","after","trim","cache_max_age"], [], [], options);

  }

  /** Subreddit Search */

  getV1RedditSubredditSearch(params: GetV1RedditSubredditSearchParams, options?: RequestOptions): Promise<GetV1RedditSubredditSearchResponse> {

    return this.request<GetV1RedditSubredditSearchResponse>("GET", "/v1/reddit/subreddit/search", params as unknown as Record<string, unknown>, ["subreddit","query","sort","timeframe","cursor"], [], [], options);

  }

  /** Post */

  getV1RedditPost(params: GetV1RedditPostParams, options?: RequestOptions): Promise<GetV1RedditPostResponse> {

    return this.request<GetV1RedditPostResponse>("GET", "/v1/reddit/post", params as unknown as Record<string, unknown>, ["url"], [], [], options);

  }

  /** Post Comments */

  getV1RedditPostComments(params: GetV1RedditPostCommentsParams, options?: RequestOptions): Promise<GetV1RedditPostCommentsResponse> {

    return this.request<GetV1RedditPostCommentsResponse>("GET", "/v1/reddit/post/comments", params as unknown as Record<string, unknown>, ["url","cursor","trim"], [], [], options);

  }

  /** Post Comments */

  postV1RedditPostComments(params: PostV1RedditPostCommentsParams, options?: RequestOptions): Promise<PostV1RedditPostCommentsResponse> {

    return this.request<PostV1RedditPostCommentsResponse>("POST", "/v1/reddit/post/comments", params as unknown as Record<string, unknown>, [], ["url","cursor","trim"], [], options);

  }

  /** Post Transcript */

  getV1RedditPostTranscript(params: GetV1RedditPostTranscriptParams, options?: RequestOptions): Promise<GetV1RedditPostTranscriptResponse> {

    return this.request<GetV1RedditPostTranscriptResponse>("GET", "/v1/reddit/post/transcript", params as unknown as Record<string, unknown>, ["url","language","cache_max_age"], [], [], options);

  }

  /** Search */

  getV1RedditSearch(params: GetV1RedditSearchParams, options?: RequestOptions): Promise<GetV1RedditSearchResponse> {

    return this.request<GetV1RedditSearchResponse>("GET", "/v1/reddit/search", params as unknown as Record<string, unknown>, ["query","filter","sort","timeframe","after","trim"], [], [], options);

  }

  /** Profile */

  getV1TruthsocialProfile(params: GetV1TruthsocialProfileParams, options?: RequestOptions): Promise<GetV1TruthsocialProfileResponse> {

    return this.request<GetV1TruthsocialProfileResponse>("GET", "/v1/truthsocial/profile", params as unknown as Record<string, unknown>, ["handle"], [], [], options);

  }

  /** User Posts */

  getV1TruthsocialUserPosts(params: GetV1TruthsocialUserPostsParams = {}, options?: RequestOptions): Promise<GetV1TruthsocialUserPostsResponse> {

    return this.request<GetV1TruthsocialUserPostsResponse>("GET", "/v1/truthsocial/user/posts", params as unknown as Record<string, unknown>, ["handle","user_id","next_max_id","trim"], [], [], options);

  }

  /** Post */

  getV1TruthsocialPost(params: GetV1TruthsocialPostParams, options?: RequestOptions): Promise<GetV1TruthsocialPostResponse> {

    return this.request<GetV1TruthsocialPostResponse>("GET", "/v1/truthsocial/post", params as unknown as Record<string, unknown>, ["url","download_media"], [], [], options);

  }

  /** Profile */

  getV1ThreadsProfile(params: GetV1ThreadsProfileParams, options?: RequestOptions): Promise<GetV1ThreadsProfileResponse> {

    return this.request<GetV1ThreadsProfileResponse>("GET", "/v1/threads/profile", params as unknown as Record<string, unknown>, ["handle","cache_max_age"], [], [], options);

  }

  /** Posts */

  getV1ThreadsUserPosts(params: GetV1ThreadsUserPostsParams, options?: RequestOptions): Promise<GetV1ThreadsUserPostsResponse> {

    return this.request<GetV1ThreadsUserPostsResponse>("GET", "/v1/threads/user/posts", params as unknown as Record<string, unknown>, ["handle","trim"], [], [], options);

  }

  /** Post */

  getV1ThreadsPost(params: GetV1ThreadsPostParams, options?: RequestOptions): Promise<GetV1ThreadsPostResponse> {

    return this.request<GetV1ThreadsPostResponse>("GET", "/v1/threads/post", params as unknown as Record<string, unknown>, ["url","trim","cache_max_age"], [], [], options);

  }

  /** Search by Keyword */

  getV1ThreadsSearch(params: GetV1ThreadsSearchParams, options?: RequestOptions): Promise<GetV1ThreadsSearchResponse> {

    return this.request<GetV1ThreadsSearchResponse>("GET", "/v1/threads/search", params as unknown as Record<string, unknown>, ["query","start_date","end_date","trim"], [], [], options);

  }

  /** Search Users */

  getV1ThreadsSearchUsers(params: GetV1ThreadsSearchUsersParams, options?: RequestOptions): Promise<GetV1ThreadsSearchUsersResponse> {

    return this.request<GetV1ThreadsSearchUsersResponse>("GET", "/v1/threads/search/users", params as unknown as Record<string, unknown>, ["query"], [], [], options);

  }

  /** Profile */

  getV1BlueskyProfile(params: GetV1BlueskyProfileParams, options?: RequestOptions): Promise<GetV1BlueskyProfileResponse> {

    return this.request<GetV1BlueskyProfileResponse>("GET", "/v1/bluesky/profile", params as unknown as Record<string, unknown>, ["handle"], [], [], options);

  }

  /** Posts */

  getV1BlueskyUserPosts(params: GetV1BlueskyUserPostsParams = {}, options?: RequestOptions): Promise<GetV1BlueskyUserPostsResponse> {

    return this.request<GetV1BlueskyUserPostsResponse>("GET", "/v1/bluesky/user/posts", params as unknown as Record<string, unknown>, ["handle","user_id"], [], [], options);

  }

  /** Post */

  getV1BlueskyPost(params: GetV1BlueskyPostParams, options?: RequestOptions): Promise<GetV1BlueskyPostResponse> {

    return this.request<GetV1BlueskyPostResponse>("GET", "/v1/bluesky/post", params as unknown as Record<string, unknown>, ["url"], [], [], options);

  }

  /** Search */

  getV1PinterestSearch(params: GetV1PinterestSearchParams, options?: RequestOptions): Promise<GetV1PinterestSearchResponse> {

    return this.request<GetV1PinterestSearchResponse>("GET", "/v1/pinterest/search", params as unknown as Record<string, unknown>, ["query","cursor","trim"], [], [], options);

  }

  /** Pin */

  getV1PinterestPin(params: GetV1PinterestPinParams, options?: RequestOptions): Promise<GetV1PinterestPinResponse> {

    return this.request<GetV1PinterestPinResponse>("GET", "/v1/pinterest/pin", params as unknown as Record<string, unknown>, ["url","trim","cache_max_age"], [], [], options);

  }

  /** User Boards */

  getV1PinterestUserBoards(params: GetV1PinterestUserBoardsParams, options?: RequestOptions): Promise<GetV1PinterestUserBoardsResponse> {

    return this.request<GetV1PinterestUserBoardsResponse>("GET", "/v1/pinterest/user/boards", params as unknown as Record<string, unknown>, ["handle","trim"], [], [], options);

  }

  /** Board */

  getV1PinterestBoard(params: GetV1PinterestBoardParams, options?: RequestOptions): Promise<GetV1PinterestBoardResponse> {

    return this.request<GetV1PinterestBoardResponse>("GET", "/v1/pinterest/board", params as unknown as Record<string, unknown>, ["url","cursor","trim"], [], [], options);

  }

  /** Search */

  getV1GoogleSearch(params: GetV1GoogleSearchParams, options?: RequestOptions): Promise<GetV1GoogleSearchResponse> {

    return this.request<GetV1GoogleSearchResponse>("GET", "/v1/google/search", params as unknown as Record<string, unknown>, ["query","region","date_posted","page"], [], [], options);

  }

  /** Profile */

  getV1TwitchProfile(params: GetV1TwitchProfileParams, options?: RequestOptions): Promise<GetV1TwitchProfileResponse> {

    return this.request<GetV1TwitchProfileResponse>("GET", "/v1/twitch/profile", params as unknown as Record<string, unknown>, ["handle","cache_max_age"], [], [], options);

  }

  /** User Videos */

  getV1TwitchUserVideos(params: GetV1TwitchUserVideosParams, options?: RequestOptions): Promise<GetV1TwitchUserVideosResponse> {

    return this.request<GetV1TwitchUserVideosResponse>("GET", "/v1/twitch/user/videos", params as unknown as Record<string, unknown>, ["handle","filter_by","sort_by"], [], [], options);

  }

  /** User Schedule */

  getV1TwitchUserSchedule(params: GetV1TwitchUserScheduleParams, options?: RequestOptions): Promise<GetV1TwitchUserScheduleResponse> {

    return this.request<GetV1TwitchUserScheduleResponse>("GET", "/v1/twitch/user/schedule", params as unknown as Record<string, unknown>, ["handle"], [], [], options);

  }

  /** Clip */

  getV1TwitchClip(params: GetV1TwitchClipParams, options?: RequestOptions): Promise<GetV1TwitchClipResponse> {

    return this.request<GetV1TwitchClipResponse>("GET", "/v1/twitch/clip", params as unknown as Record<string, unknown>, ["url","cache_max_age"], [], [], options);

  }

  /** Artist */

  getV1AppleMusicArtist(params: GetV1AppleMusicArtistParams = {}, options?: RequestOptions): Promise<GetV1AppleMusicArtistResponse> {

    return this.request<GetV1AppleMusicArtistResponse>("GET", "/v1/apple-music/artist", params as unknown as Record<string, unknown>, ["id","url"], [], [], options);

  }

  /** Album */

  getV1AppleMusicAlbum(params: GetV1AppleMusicAlbumParams = {}, options?: RequestOptions): Promise<GetV1AppleMusicAlbumResponse> {

    return this.request<GetV1AppleMusicAlbumResponse>("GET", "/v1/apple-music/album", params as unknown as Record<string, unknown>, ["id","url"], [], [], options);

  }

  /** Track */

  getV1AppleMusicTrack(params: GetV1AppleMusicTrackParams = {}, options?: RequestOptions): Promise<GetV1AppleMusicTrackResponse> {

    return this.request<GetV1AppleMusicTrackResponse>("GET", "/v1/apple-music/track", params as unknown as Record<string, unknown>, ["id","url"], [], [], options);

  }

  /** Search */

  getV1AppleMusicSearch(params: GetV1AppleMusicSearchParams, options?: RequestOptions): Promise<GetV1AppleMusicSearchResponse> {

    return this.request<GetV1AppleMusicSearchResponse>("GET", "/v1/apple-music/search", params as unknown as Record<string, unknown>, ["query","type"], [], [], options);

  }

  /** Artist */

  getV1SpotifyArtist(params: GetV1SpotifyArtistParams = {}, options?: RequestOptions): Promise<GetV1SpotifyArtistResponse> {

    return this.request<GetV1SpotifyArtistResponse>("GET", "/v1/spotify/artist", params as unknown as Record<string, unknown>, ["id","url"], [], [], options);

  }

  /** Track */

  getV1SpotifyTrack(params: GetV1SpotifyTrackParams = {}, options?: RequestOptions): Promise<GetV1SpotifyTrackResponse> {

    return this.request<GetV1SpotifyTrackResponse>("GET", "/v1/spotify/track", params as unknown as Record<string, unknown>, ["id","url"], [], [], options);

  }

  /** Album */

  getV1SpotifyAlbum(params: GetV1SpotifyAlbumParams = {}, options?: RequestOptions): Promise<GetV1SpotifyAlbumResponse> {

    return this.request<GetV1SpotifyAlbumResponse>("GET", "/v1/spotify/album", params as unknown as Record<string, unknown>, ["id","url"], [], [], options);

  }

  /** Playlist */

  getV1SpotifyPlaylist(params: GetV1SpotifyPlaylistParams = {}, options?: RequestOptions): Promise<GetV1SpotifyPlaylistResponse> {

    return this.request<GetV1SpotifyPlaylistResponse>("GET", "/v1/spotify/playlist", params as unknown as Record<string, unknown>, ["id","url","cursor"], [], [], options);

  }

  /** Search */

  getV1SpotifySearch(params: GetV1SpotifySearchParams, options?: RequestOptions): Promise<GetV1SpotifySearchResponse> {

    return this.request<GetV1SpotifySearchResponse>("GET", "/v1/spotify/search", params as unknown as Record<string, unknown>, ["query"], [], [], options);

  }

  /** Podcast */

  getV1SpotifyPodcast(params: GetV1SpotifyPodcastParams = {}, options?: RequestOptions): Promise<GetV1SpotifyPodcastResponse> {

    return this.request<GetV1SpotifyPodcastResponse>("GET", "/v1/spotify/podcast", params as unknown as Record<string, unknown>, ["id","url"], [], [], options);

  }

  /** Podcast Episodes */

  getV1SpotifyPodcastEpisodes(params: GetV1SpotifyPodcastEpisodesParams = {}, options?: RequestOptions): Promise<GetV1SpotifyPodcastEpisodesResponse> {

    return this.request<GetV1SpotifyPodcastEpisodesResponse>("GET", "/v1/spotify/podcast/episodes", params as unknown as Record<string, unknown>, ["id","url","cursor"], [], [], options);

  }

  /** Artist */

  getV1SoundcloudArtist(params: GetV1SoundcloudArtistParams = {}, options?: RequestOptions): Promise<GetV1SoundcloudArtistResponse> {

    return this.request<GetV1SoundcloudArtistResponse>("GET", "/v1/soundcloud/artist", params as unknown as Record<string, unknown>, ["handle","url"], [], [], options);

  }

  /** Artist Tracks */

  getV1SoundcloudArtistTracks(params: GetV1SoundcloudArtistTracksParams = {}, options?: RequestOptions): Promise<GetV1SoundcloudArtistTracksResponse> {

    return this.request<GetV1SoundcloudArtistTracksResponse>("GET", "/v1/soundcloud/artist/tracks", params as unknown as Record<string, unknown>, ["handle","url","cursor"], [], [], options);

  }

  /** Track */

  getV1SoundcloudTrack(params: GetV1SoundcloudTrackParams, options?: RequestOptions): Promise<GetV1SoundcloudTrackResponse> {

    return this.request<GetV1SoundcloudTrackResponse>("GET", "/v1/soundcloud/track", params as unknown as Record<string, unknown>, ["url"], [], [], options);

  }

  /** Profile */

  getV1KwaiProfile(params: GetV1KwaiProfileParams = {}, options?: RequestOptions): Promise<GetV1KwaiProfileResponse> {

    return this.request<GetV1KwaiProfileResponse>("GET", "/v1/kwai/profile", params as unknown as Record<string, unknown>, ["handle","url"], [], [], options);

  }

  /** User Posts */

  getV1KwaiUserPosts(params: GetV1KwaiUserPostsParams = {}, options?: RequestOptions): Promise<GetV1KwaiUserPostsResponse> {

    return this.request<GetV1KwaiUserPostsResponse>("GET", "/v1/kwai/user/posts", params as unknown as Record<string, unknown>, ["handle","url","cursor","count"], [], [], options);

  }

  /** Post */

  getV1KwaiPost(params: GetV1KwaiPostParams = {}, options?: RequestOptions): Promise<GetV1KwaiPostResponse> {

    return this.request<GetV1KwaiPostResponse>("GET", "/v1/kwai/post", params as unknown as Record<string, unknown>, ["url"], [], [], options);

  }

  /** Clip */

  getV1KickClip(params: GetV1KickClipParams, options?: RequestOptions): Promise<GetV1KickClipResponse> {

    return this.request<GetV1KickClipResponse>("GET", "/v1/kick/clip", params as unknown as Record<string, unknown>, ["url"], [], [], options);

  }

  /** User Profile */

  getV1SnapchatProfile(params: GetV1SnapchatProfileParams, options?: RequestOptions): Promise<GetV1SnapchatProfileResponse> {

    return this.request<GetV1SnapchatProfileResponse>("GET", "/v1/snapchat/profile", params as unknown as Record<string, unknown>, ["handle"], [], [], options);

  }

  /** Spotlight by Link */

  getV1SnapchatSpotlight(params: GetV1SnapchatSpotlightParams, options?: RequestOptions): Promise<GetV1SnapchatSpotlightResponse> {

    return this.request<GetV1SnapchatSpotlightResponse>("GET", "/v1/snapchat/spotlight", params as unknown as Record<string, unknown>, ["url"], [], [], options);

  }

  /** Spotlight Comments by Link */

  getV1SnapchatSpotlightComments(params: GetV1SnapchatSpotlightCommentsParams, options?: RequestOptions): Promise<GetV1SnapchatSpotlightCommentsResponse> {

    return this.request<GetV1SnapchatSpotlightCommentsResponse>("GET", "/v1/snapchat/spotlight/comments", params as unknown as Record<string, unknown>, ["url","cursor"], [], [], options);

  }

  /** Find Social Profiles */

  getV1FindSocialProfiles(params: GetV1FindSocialProfilesParams, options?: RequestOptions): Promise<GetV1FindSocialProfilesResponse> {

    return this.request<GetV1FindSocialProfilesResponse>("GET", "/v1/find-social-profiles", params as unknown as Record<string, unknown>, ["platform","handle","cache_max_age"], [], [], options);

  }

  /** Get Age and Gender */

  getV1DetectAgeGender(params: GetV1DetectAgeGenderParams, options?: RequestOptions): Promise<GetV1DetectAgeGenderResponse> {

    return this.request<GetV1DetectAgeGenderResponse>("GET", "/v1/detect-age-gender", params as unknown as Record<string, unknown>, ["url"], [], [], options);

  }

  /** Linktree page */

  getV1Linktree(params: GetV1LinktreeParams, options?: RequestOptions): Promise<GetV1LinktreeResponse> {

    return this.request<GetV1LinktreeResponse>("GET", "/v1/linktree", params as unknown as Record<string, unknown>, ["url","cache_max_age"], [], [], options);

  }

  /** Komi page */

  getV1Komi(params: GetV1KomiParams, options?: RequestOptions): Promise<GetV1KomiResponse> {

    return this.request<GetV1KomiResponse>("GET", "/v1/komi", params as unknown as Record<string, unknown>, ["url","cache_max_age"], [], [], options);

  }

  /** Pillar page */

  getV1Pillar(params: GetV1PillarParams, options?: RequestOptions): Promise<GetV1PillarResponse> {

    return this.request<GetV1PillarResponse>("GET", "/v1/pillar", params as unknown as Record<string, unknown>, ["url","cache_max_age"], [], [], options);

  }

  /** Linkbio page */

  getV1Linkbio(params: GetV1LinkbioParams, options?: RequestOptions): Promise<GetV1LinkbioResponse> {

    return this.request<GetV1LinkbioResponse>("GET", "/v1/linkbio", params as unknown as Record<string, unknown>, ["url","cache_max_age"], [], [], options);

  }

  /** Amazon Shop page */

  getV1AmazonShop(params: GetV1AmazonShopParams, options?: RequestOptions): Promise<GetV1AmazonShopResponse> {

    return this.request<GetV1AmazonShopResponse>("GET", "/v1/amazon/shop", params as unknown as Record<string, unknown>, ["url","pageToken"], [], [], options);

  }

  /** Get credit balance */

  getV1AccountCreditBalance(options?: RequestOptions): Promise<GetV1AccountCreditBalanceResponse> {

    return this.request<GetV1AccountCreditBalanceResponse>("GET", "/v1/account/credit-balance", undefined, [], [], [], options);

  }

  /** Get request history */

  getV1AccountGetApiUsage(params: GetV1AccountGetApiUsageParams = {}, options?: RequestOptions): Promise<GetV1AccountGetApiUsageResponse> {

    return this.request<GetV1AccountGetApiUsageResponse>("GET", "/v1/account/get-api-usage", params as unknown as Record<string, unknown>, ["page","endpoint","statusCode"], [], [], options);

  }

  /** Get daily usage */

  getV1AccountGetDailyUsageCount(options?: RequestOptions): Promise<GetV1AccountGetDailyUsageCountResponse> {

    return this.request<GetV1AccountGetDailyUsageCountResponse>("GET", "/v1/account/get-daily-usage-count", undefined, [], [], [], options);

  }

  /** Get most used routes */

  getV1AccountGetMostUsedRoutes(params: GetV1AccountGetMostUsedRoutesParams = {}, options?: RequestOptions): Promise<GetV1AccountGetMostUsedRoutesResponse> {

    return this.request<GetV1AccountGetMostUsedRoutesResponse>("GET", "/v1/account/get-most-used-routes", params as unknown as Record<string, unknown>, ["start_time","end_time"], [], [], options);

  }

  /** Profile */

  getV1Linkme(params: GetV1LinkmeParams, options?: RequestOptions): Promise<GetV1LinkmeResponse> {

    return this.request<GetV1LinkmeResponse>("GET", "/v1/linkme", params as unknown as Record<string, unknown>, ["url","cache_max_age"], [], [], options);

  }

}
