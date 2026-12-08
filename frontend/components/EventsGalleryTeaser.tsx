import Button from "./Button";

export default function EventsGalleryTeaser() {
  return (
    <div className="ev-gallery">
      <div className="ev-gallery__picture">Past event photo</div>
      <h3>Missed one?</h3>
      <p>Photos and videos from past events live in the gallery.</p>
      <Button variant="pink" href="/gallery">
        See the gallery
      </Button>
    </div>
  );
}
