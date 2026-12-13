/**
 * Wraps Docusaurus' BlogPostItem to show the post's category badge above the
 * title on individual article pages. Everything else is the original component.
 */
import React from 'react';
import BlogPostItemOriginal from '@theme-original/BlogPostItem';
import {useBlogPost} from '@docusaurus/plugin-content-blog/client';
import {usePluginData} from '@docusaurus/useGlobalData';

export default function BlogPostItemWrapper(props) {
  const {metadata, isBlogPostPage} = useBlogPost();
  const {posts = []} = usePluginData('inbeta-blog-index') || {};
  const post = posts.find((p) => p.permalink === metadata.permalink);

  return (
    <>
      {isBlogPostPage && post && (
        <div className="article-category">
          <span className={`badge badge-${post.category}`}>{post.category}</span>
        </div>
      )}
      <BlogPostItemOriginal {...props} />
    </>
  );
}
