import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { AlertCircle, MapPin, User } from 'lucide-react';

export function CommentInput({ onSubmit, loadingLoc, city }) {
    const [text, setText] = useState('');
    const [userName, setUserName] = useState('');
    const [homeCity, setHomeCity] = useState('');
    const [error, setError] = useState(null);

    const handleChange = (e) => {
        setText(e.target.value);
        if (error) setError(null);
    };

    const handleSubmit = () => {
        if (!text.trim()) return;
        if (!userName.trim()) {
            setError('Please enter your name.');
            return;
        }
        if (!homeCity.trim()) {
            setError('Please enter your home city (where you belong).');
            return;
        }

        // Regex to allow all Unicode letters (international languages), numbers, spaces, and standard punctuation.
        // It blocks strictly "special" symbols like @, #, $, %, ^, &, *, (, ), etc. unless they are standard punctuation.
        // \p{L} matches any unicode letter. \p{N} matches numbers.
        const isValid = /^[0-9\p{L}\s.,!?'"\-]+$/u.test(text);

        if (!isValid) {
            setError('Comments containing special characters (like @, #, $) are not allowed. Please use only letters and standard punctuation.');
            return;
        }

        onSubmit(text, userName, homeCity);
        setText('');
        // Optional: clear user/homeCity or keep them for convenience? Keeping them is better UX.
    };

    return (
        <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <label className="text-xs font-medium flex items-center gap-1 text-muted-foreground">
                        <User className="w-3 h-3" /> Name
                    </label>
                    <Input
                        placeholder="Your Name"
                        value={userName}
                        onChange={(e) => setUserName(e.target.value)}
                        className="h-9"
                    />
                </div>
                <div className="space-y-2">
                    <label className="text-xs font-medium flex items-center gap-1 text-muted-foreground">
                        <MapPin className="w-3 h-3" /> Home City (Where you belong)
                    </label>
                    <Input
                        placeholder="e.g. London, Tokyo"
                        value={homeCity}
                        onChange={(e) => setHomeCity(e.target.value)}
                        className="h-9"
                    />
                </div>
            </div>

            <div className="relative">
                <Textarea
                    placeholder="Share your thoughts..."
                    value={text}
                    onChange={handleChange}
                    className="min-h-[100px] resize-none border-gray-200 focus:border-black transition-all"
                />
                {error && (
                    <div className="absolute bottom-2 left-2 flex items-center text-red-500 text-xs">
                        <AlertCircle className="w-3 h-3 mr-1" />
                        {error}
                    </div>
                )}
            </div>
            <div className="flex justify-between items-center">
                {city ? (
                    <div className="text-xs text-muted-foreground flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        Posting near: <span className="font-semibold text-black">{loadingLoc ? 'Locating...' : city}</span>
                    </div>
                ) : (
                    <div /> // Spacer to keep button aligned right if needed, or just let justify-between work
                )}
                <Button
                    onClick={handleSubmit}
                    disabled={!text.trim() || loadingLoc}
                    className="bg-black text-white hover:bg-gray-800"
                >
                    Post Comment
                </Button>
            </div>
        </div>
    );
}
