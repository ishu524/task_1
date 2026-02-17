import { useState, useEffect } from 'react';

export function useLocation() {
    const [city, setCity] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!navigator.geolocation) {
            setError('Geolocation is not supported by your browser');
            return;
        }

        setLoading(true);
        navigator.geolocation.getCurrentPosition(
            async (position) => {
                try {
                    const { latitude, longitude } = position.coords;
                    const response = await fetch(
                        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`
                    );
                    const data = await response.json();
                    const userCity =
                        data.address.city ||
                        data.address.town ||
                        data.address.village ||
                        data.address.hamlet ||
                        data.address.suburb ||
                        data.address.neighbourhood ||
                        data.address.county ||
                        data.address.state ||
                        null;
                    setCity(userCity);
                } catch (err) {
                    console.error(err);
                    setError('Failed to fetch location data');
                    setCity(null);
                } finally {
                    setLoading(false);
                }
            },
            (err) => {
                console.error(err);
                setError('Location permission denied or unavailable');
                setCity(null);
                setLoading(false);
            }
        );
    }, []);

    return { city, loading, error };
}
