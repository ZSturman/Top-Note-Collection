import { postits } from "#site/content"
import { MDXContent } from "@/components/mdx-components"
import { notFound } from "next/navigation"

type PostitPageProps = {
    params: {
        slug: string[]
    }
}

async function getPostitFromParams(params: PostitPageProps["params"]) {
    const slug = params.slug.join("/")
    const postit = postits.find((postit) => postit.slugAsParams === slug)
    if (!postit) {
        throw new Error(`Postit not found for slug ${slug}`)
    }
    return postit
}

export async function generateStaticParams(): Promise<PostitPageProps["params"][]> {
    return postits.map((postit) => ({
        slug: postit.slug.split("/")
    }))
}
 
export default async function PostitPage({ params }: PostitPageProps) {
    const postit = await getPostitFromParams(params)

    /* if (!postit || !postit.published) { */
    if (!postit) {
        notFound()
    }

    return (
        <article className="container py-6 prose dark-prose-invert max-w-3xl mx-auto">
            <h1 className="mb-2">
                {postit.title}
            </h1>
            <MDXContent code={postit.body} />
        </article>
    )
}