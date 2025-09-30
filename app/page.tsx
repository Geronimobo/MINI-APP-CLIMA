import SearchBox from "@/components/SearchBox";
import WeatherPanel from "@/components/WeatherPanel";

export default function Home({ searchParams }: { searchParams: { lat?: string; lon?: string; name?: string; country?: string } }) {
  const initial = (searchParams.lat && searchParams.lon && searchParams.name)
    ? {
        name: decodeURIComponent(searchParams.name),
        country: decodeURIComponent(searchParams.country || ""),
        latitude: Number(searchParams.lat),
        longitude: Number(searchParams.lon),
      }
    : null;

  return (
    <div className="grid gap-6">
      <div className="card">
        <SearchBox />
      </div>

      <WeatherPanel initialLocation={initial} />
    </div>
  );
}
