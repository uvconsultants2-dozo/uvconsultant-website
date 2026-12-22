import Link from "next/link";
import { Arrow } from "./Icons";
import { Mesh } from "./Mesh";

export function Cta() {
  return (
    <section className="cta on-dark" aria-labelledby="cta-title">
      <Mesh className="cta-mesh" />
      <div className="wrap cta-in">
        <div>
          <h2 id="cta-title">Let’s Build What’s Next for Your Business.</h2>
          <p>Partner with UV Consultants for innovative, scalable and reliable technology solutions.</p>
        </div>
        <Link href="/contact" className="btn btn-teal">Discuss Your Project <Arrow /></Link>
      </div>
    </section>
  );
}
