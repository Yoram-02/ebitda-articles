export interface Article {
    id: string;
    title: string;
    date: string;
    summary: string;
  }
  
  export interface ArticlesResponse {
    articles: Article[];
    pagination: {
      page: number;
      limit: number;
      total: number;
      totalPages: number;
    };
  }
  
  export interface FetchArticlesParams {
    query?: string;
    sort?: 'asc' | 'desc';
    page?: number;
    limit?: number;
  }


  export interface ChatMessage {
    id: string
    type: "user" | "bot"
    content: string
    timestamp: Date
    sources?: string[]
  }
  
  export interface ChatState {
    messages: ChatMessage[]
    isLoading: boolean
    isOpen: boolean
    error: string | null
  }
  