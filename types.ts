
export interface SlideData {
  id: string;
  title: string;
  content: string;
  image?: string;
  bgColor: string;
  type: 'intro' | 'memory' | 'message' | 'gift' | 'closing';
}

export interface GeneratedMessage {
  text: string;
}
