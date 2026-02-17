import { useState } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { ThumbsUp, ThumbsDown, Globe, Loader2, ChevronDown, MapPin, Home } from 'lucide-react';

const LANGUAGES = [
    { code: 'en', name: 'English' },
    { code: 'es', name: 'Spanish' },
    { code: 'fr', name: 'French' },
    { code: 'de', name: 'German' },
    { code: 'hi', name: 'Hindi' },
    { code: 'ja', name: 'Japanese' },
    { code: 'zh', name: 'Chinese' },
    { code: 'ar', name: 'Arabic' },
    { code: 'ru', name: 'Russian' },
    { code: 'pt', name: 'Portuguese' },
];

export function CommentItem({ comment, onLike, onDislike }) {
    const [translatedText, setTranslatedText] = useState(null);
    const [isTranslating, setIsTranslating] = useState(false);
    const [showTranslated, setShowTranslated] = useState(false);
    const [targetLang, setTargetLang] = useState('en');

    const handleTranslate = async (langCode) => {
        setIsTranslating(true);
        setTargetLang(langCode);

        try {
            const response = await fetch(
                `https://api.mymemory.translated.net/get?q=${encodeURIComponent(comment.text)}&langpair=Autodetect|${langCode}`
            );
            const data = await response.json();

            if (data.responseData) {
                setTranslatedText(data.responseData.translatedText);
                setShowTranslated(true);
            }
        } catch (error) {
            console.error("Translation failed:", error);
        } finally {
            setIsTranslating(false);
        }
    };

    const toggleOriginal = () => {
        setShowTranslated(!showTranslated);
    };

    return (
        <Card className="mb-4 border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-4">
                <div className="flex items-start space-x-4">
                    <Avatar>
                        <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${comment.id}`} />
                        <AvatarFallback>{comment.user.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 space-y-2">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-2">
                                <span className="font-bold text-sm">{comment.user}</span>

                                {/* Home City Badge */}
                                {comment.homeCity && (
                                    <Badge variant="outline" className="text-[10px] font-normal flex items-center gap-1 border-blue-200 bg-blue-50 text-blue-700 hover:bg-blue-100">
                                        <Home className="w-3 h-3" />
                                        from {comment.homeCity}
                                    </Badge>
                                )}

                                {/* Posting Location Badge */}
                                {comment.city && (
                                    <Badge variant="secondary" className="text-[10px] font-normal flex items-center gap-1">
                                        <MapPin className="w-3 h-3" />
                                        posted at {comment.city}
                                    </Badge>
                                )}
                            </div>
                            <span className="text-xs text-muted-foreground whitespace-nowrap">
                                {comment.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </span>
                        </div>

                        <p className="text-sm text-gray-800 leading-relaxed mt-1">
                            {showTranslated ? (
                                <span>
                                    {translatedText} <span className="text-xs text-muted-foreground">({LANGUAGES.find(l => l.code === targetLang)?.name})</span>
                                </span>
                            ) : (
                                comment.text
                            )}
                        </p>

                        <div className="flex items-center space-x-4 pt-2">
                            <Button
                                variant="ghost"
                                size="sm"
                                className="h-8 px-2 text-muted-foreground hover:text-green-600"
                                onClick={() => onLike(comment.id)}
                            >
                                <ThumbsUp className="w-4 h-4 mr-1" />
                                <span className="text-xs">{comment.likes}</span>
                            </Button>
                            <Button
                                variant="ghost"
                                size="sm"
                                className="h-8 px-2 text-muted-foreground hover:text-red-600"
                                onClick={() => onDislike(comment.id)}
                            >
                                <ThumbsDown className="w-4 h-4 mr-1" />
                                <span className="text-xs">{comment.dislikes}</span>
                            </Button>

                            <div className="ml-auto flex items-center space-x-2">
                                {showTranslated && (
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        className="h-8 px-2 text-muted-foreground"
                                        onClick={toggleOriginal}
                                    >
                                        Show Original
                                    </Button>
                                )}

                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="ghost" size="sm" className="h-8 px-2 text-muted-foreground">
                                            {isTranslating ? (
                                                <Loader2 className="w-4 h-4 mr-1 animate-spin" />
                                            ) : (
                                                <Globe className="w-4 h-4 mr-1" />
                                            )}
                                            <span className="text-xs">Translate</span>
                                            <ChevronDown className="w-3 h-3 ml-1 opacity-50" />
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent align="end">
                                        {LANGUAGES.map((lang) => (
                                            <DropdownMenuItem
                                                key={lang.code}
                                                onClick={() => handleTranslate(lang.code)}
                                            >
                                                {lang.name}
                                            </DropdownMenuItem>
                                        ))}
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </div>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
