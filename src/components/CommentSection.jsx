import { ScrollArea } from '@/components/ui/scroll-area';
import { CommentInput } from './CommentInput';
import { CommentItem } from './CommentItem';
import { useComments } from '@/hooks/useComments';
import { useLocation } from '@/hooks/useLocation';

export function CommentSection() {
    const { comments, addComment, handleLike, handleDislike } = useComments();
    const { city, loading: loadingLoc } = useLocation();

    return (
        <div className="w-full max-w-2xl mx-auto p-4 space-y-8">
            <div className="space-y-2">
                <h2 className="text-2xl font-bold tracking-tight">Discussion</h2>
                <p className="text-muted-foreground text-sm">
                    Join the conversation. Be respectful and safe.
                </p>
            </div>

            <div className="bg-white p-6 rounded-lg border shadow-sm">
                <CommentInput
                    onSubmit={(text, userName, homeCity) => addComment(text, city, userName, homeCity)}
                    loadingLoc={loadingLoc}
                    city={city}
                />
            </div>

            <div className="space-y-4">
                {comments.length === 0 ? (
                    <div className="text-center py-10 text-muted-foreground text-sm">
                        No comments yet. Be the first to share your thoughts!
                    </div>
                ) : (
                    <ScrollArea className="h-[600px] pr-4">
                        {comments.map((comment) => (
                            <CommentItem
                                key={comment.id}
                                comment={comment}
                                onLike={handleLike}
                                onDislike={handleDislike}
                            />
                        ))}
                    </ScrollArea>
                )}
            </div>
        </div>
    );
}
