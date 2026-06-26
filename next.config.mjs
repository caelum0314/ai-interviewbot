/** @type {import('next').NextConfig} */
const isGiteePages = process.env.DEPLOY_TARGET === "gitee";
const repoName = "ai-interviewbot";

const nextConfig = {
  output: "export",
  basePath: isGiteePages ? `/${repoName}` : "",
  assetPrefix: isGiteePages ? `/${repoName}` : "",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
