import Icon from "../components/Icon";
import { ButtonLink } from "../components/UI";

export default function NotFound() {
  return (
    <div className="container not-found">
      <div className="section-kicker">oops · 404</div>
      <h1>This page wandered off.</h1>
      <p>Nothing to see here. Let&apos;s get you back to the good stuff.</p>
      <Icon name="route" size={48} />
      <ButtonLink to="/" variant="primary" icon="arrowRight">
        Back to home
      </ButtonLink>
    </div>
  );
}
