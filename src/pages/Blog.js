// src/pages/BlogPage.jsx
import { useEffect, lazy, Suspense } from "react";
import style from "../assets/style/Blog.module.css";
import { useLocation } from "react-router-dom";
import { Helmet } from "react-helmet";
import { useSelector, useDispatch } from "react-redux";
import { blogState } from "../redux/Blog/blog";
import { fetchBlogs } from "../redux/Blog/blog";
const BlogHeader = lazy(() => import("../components/blog/BlogHeader"));
const BlogLetter = lazy(() => import("../components/blog/BlogLetter"));
const BlogCards = lazy(() => import("../components/blog/StatisticsSection"));
const PopularCards = lazy(() => import("../components/blog/PopularSection"));
const BlogSearch = lazy(() => import("../components/blog/BlogSearch"));
const EventCards = lazy(() => import("../components/blog/EventCards"));
const PlacesToVisit = lazy(() => import("../components/blog/PlacesToVisitSection"));

function BlogPage() {
  const dispatch = useDispatch();
  const { blogData, status } = useSelector(blogState);
  const urlpath = useLocation();
  const pathName = urlpath.pathname;
  const titlePage = "Blog Page";
  let urlId;

  useEffect(() => {
    if (!blogData && status === "idle") dispatch(fetchBlogs());
  }, [blogData, status, dispatch]);

  return (
    <>
      <Helmet>
        <title>{titlePage}</title>
        <meta name="description" content={blogData?.main?.description} />
      </Helmet>
      <Suspense fallback={<p>Loading...</p>}>
        <div className={style.blogPageStyle}>
          <BlogHeader data={blogData?.slider} />
          <div className={style.firstConBackground}>
            <div className="container">
              <div className={`row ${style.rowBlog}`}>
                <div className={`col-lg-7 col-md-12 col-sm-12 ${style.blogLetterPaddingTop}`}>
                  <BlogLetter />
                </div>
                <div className={`col-lg-5 col-md-12 col-sm-12 pt-4 ${style.SearchEventContainer}`}>
                  <BlogSearch />
                  <div>
                    <EventCards data={blogData?.events} pathName={pathName} urlId={urlId} />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className={style.secondConBackground}>
            <div className="container">
              <div className="row">
                <div>
                  <BlogCards data={blogData?.statistics} lengthCards={blogData?.statistics?.model?.length} />
                </div>
              </div>
            </div>
          </div>
          <div className={style.lastConBackground}>
            <div className="container">
              <div className={style.columnCardsMainDiv}>
                <PopularCards data={blogData?.around} urlId={urlId} />
              </div>
            </div>
            <div className="container">
              <div className="pt-5">
                <PlacesToVisit data={blogData?.visit} lengthCards={blogData?.visit?.model?.length} urlId={urlId} />
              </div>
            </div>
          </div>
        </div>
      </Suspense>
    </>
  );
}
export default BlogPage;
