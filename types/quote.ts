export {};

declare global{
    interface Quote{
        created_at: string
        id: number
        likes: number | null
        quote: string | null
        showComments: boolean | null
        slack_id: string | null
    }

    interface Comment{
        author: string | null
        content: string
        created_at: string
        id: number
        quote_id: number 
    }

    interface CommentRespone{
        result: Comment[]
     }
}

