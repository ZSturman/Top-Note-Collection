type PostitItemProps = {
    slug: string
    title: string
    description?: string
    date: string
}

export function PostitItem({ slug, title, description, date }: PostitItemProps) {
    return (
        <div className="bg-white shadow-md rounded-md p-5">
            <h2 className="text-lg font-bold">{title}</h2>
            <p>{description}</p>
            <p>{date}</p>
        </div>
    )
}