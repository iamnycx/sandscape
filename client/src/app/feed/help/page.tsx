export default function HelpPage() {
  return (
    <main className="mx-auto max-w-3xl p-6 space-y-6 font-sans text-xl leading-relaxed">
      <header className="space-y-2">
        <h1 className="text-2xl font-semibold">
          What this whole thing is about?
        </h1>
        <p>well… the way this all started was very simple.</p>
      </header>

      <section className="space-y-4">
        <h1>we were given a problem statement:</h1>

        <p>
          “build a low-cost, camera-based automated mapping system that
          estimates sand grain size distribution and classifies beaches, with
          GNSS/GPS integration.”
        </p>

        <p>sounds simple right?</p>

        <p>except it absolutely isn’t.</p>

        <p>
          we were supposed to measure sand grain size, identify whether it’s
          fine, medium or coarse… but we ended up making an entire mini{" "}
          <strong>mathematical station for computation</strong>, because just
          calculating D10/D50 wasn’t enough.
        </p>

        <p>not even close.</p>

        <p>
          we're a team of software people — no civil engineering background, no
          coastal geomorphology degree. but honestly, it turned out to be
          fascinating.
        </p>

        <p>
          the more we read, the more insane it felt that <strong>sand</strong>,
          the thing literally under everyone’s feet, is the backbone of almost
          everything around us — and yet the way scientists study it is still
          extremely slow and manual.
        </p>

        <p>
          the Ministry of Earth Sciences put forward this problem, and we picked
          it…
          <em>at first without taking it seriously</em>.
        </p>

        <p>
          but as we digged deeper (pun intended), we realised something
          shocking:
        </p>

        <p>
          there is <strong>no open-source Indian sand dataset</strong>. none.
        </p>

        <p>
          for the world’s <strong>second most used resource</strong>, the
          country has <strong>zero</strong>
          openly accessible data.
        </p>

        <p>
          scientists still go to the field, collect samples manually, dry them,
          sieve them, weigh them, compute percentiles, run stats… and all of
          this takes <strong>hours to days</strong>, for just <em>one</em>{" "}
          sample.
        </p>

        <p>in 2025, that shouldn’t be normal.</p>

        <p>so we built something.</p>

        <p>and honestly… we built more than what they asked for.</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-medium">what we built</h2>
        <p>
          we built a <strong>low-cost camera-based mapping “system”</strong>,
          end-to-end, that lets you:
        </p>

        <ol className="list-decimal list-inside space-y-2">
          <li>
            take a picture of sand (smartphone / raspberry pi camera / drone)
          </li>
          <li>upload it to our portal</li>
          <li>get back complete grain size distribution</li>
          <li>get phi values, percentiles, sorting, asymmetry, kurtosis</li>
          <li>get the beach classification (AI based)</li>
          <li>
            get GPS-mapped location history (if the image contains geo-tags)
          </li>
        </ol>

        <p>
          everything happens automatically — in under a few seconds. you send{" "}
          <strong>one image</strong> → our server does the processing → you get
          meaningful, research-grade data.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-medium">why this matters</h2>

        <p>
          if you're a researcher, geologist, coastal engineer, ecologist, or
          just someone curious — you no longer need:
        </p>

        <ul className="list-disc list-inside space-y-1">
          <li>physical sieving</li>
          <li>lab equipment</li>
          <li>drying ovens</li>
          <li>sediment splitters</li>
          <li>10 hours of manual calculation</li>
          <li>multiple field visits</li>
          <li>
            and the whole struggle that the “Practical Handbook of Grain Size
            Analysis” talks about
          </li>
        </ul>

        <p>we turn your image into:</p>

        <p>
          D10, D16, D25, D50, D65, D75, D84, D90 → converted automatically into{" "}
          <em>φ (phi)</em> → fed into formulas to compute a wide range of
          granulometric indices used by real scientists.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-medium">how the hardware side works</h2>

        <p>(the star of the show)</p>

        <p>
          so the original goal was a{" "}
          <strong>low-cost camera-based sand mapping system</strong>. and we
          absolutely did build it.
        </p>

        <p>you can use:</p>

        <ul className="list-disc list-inside space-y-1">
          <li>
            your <strong>smartphone</strong>
          </li>
          <li>
            a <strong>raspberry pi camera</strong>
          </li>
          <li>
            a <strong>drone image</strong>
          </li>
          <li>
            literally <em>any</em> device that can take a reasonably clear
            picture
          </li>
        </ul>

        <p>
          because our whole system is uniform — it only needs{" "}
          <strong>one good image</strong>.
        </p>

        <h3 className="text-lg font-medium">requirements for the image</h3>

        <p>
          to get the actual grain size in mm: you need{" "}
          <strong>scale reference</strong>. so we offer two ways:
        </p>

        <ol className="list-decimal list-inside space-y-2">
          <li>
            <strong>coin-based reference</strong>
            <p className="mt-1">
              if you don't know the height of the image — we trained a model to
              detect an Indian coin. it takes ~30 seconds to analyze. we
              annotated the dataset manually (will open-source it).
            </p>
          </li>
          <li>
            <strong>height-based reference</strong>
            <p className="mt-1">
              if using a drone — just send height metadata, no coin needed.
            </p>
          </li>
        </ol>

        <h3 className="text-lg font-medium">gps integration</h3>

        <p>
          if your image contains GPS EXIF data: we extract it, map it on our
          dashboard, keep the history, and help researchers build longitudinal
          datasets.
        </p>

        <h3 className="text-lg font-medium">drone integration</h3>

        <p>
          we’re not building drone automation <em>yet</em>, but we suggest using
          drones for people who want large-scale sampling across the beach
          without physically walking to every location. for smaller sets (15–20
          samples), smartphones are enough.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-medium">
          what the system does (the pipeline)
        </h2>

        <p>
          upload image → server receives it → pre-processing → segmentation +
          grain detection → coin/height calibration → grain size estimation →
          percentile calculation → φ conversion → granulometric indices → graphs
          + distribution curves → summary → AI-based beach classification → GPS
          mapping → done.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-medium">formulas we currently compute</h2>

        <h3 className="text-lg font-medium">Sorting & Dispersion</h3>
        <ul className="list-disc list-inside space-y-1">
          <li>Trask Sorting Index</li>
          <li>Krumbein Index (Qdφ)</li>
          <li>Otto–Inman Dispersion</li>
          <li>Cailleux Dispersion</li>
          <li>Pomerol Heterometry</li>
          <li>Folk–Ward Dispersion (σI)</li>
        </ul>

        <h3 className="text-lg font-medium">Asymmetry / Skewness</h3>
        <ul className="list-disc list-inside space-y-1">
          <li>Trask asymmetry (ast)</li>
          <li>Inman asymmetry (central)</li>
          <li>Inman asymmetry (extremities)</li>
          <li>Krumbein skewness (SKφ)</li>
          <li>Pomerol asymmetry</li>
        </ul>

        <h3 className="text-lg font-medium">Position & Mean</h3>
        <ul className="list-disc list-inside space-y-1">
          <li>Folk–Ward Mean Grain Size (MG)</li>
          <li>Median φ</li>
        </ul>

        <h3 className="text-lg font-medium">Shape Indices</h3>
        <p>
          multiple grain-shape related computations (derived from image
          contours)
        </p>

        <p>we even provide graphs, for the “we don’t read crew”</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-medium">image guidelines</h2>

        <ol className="list-decimal list-inside space-y-1">
          <li>
            image must be <strong>sharp</strong>
          </li>
          <li>sand grains visible (avoid shadows)</li>
          <li>
            include <strong>coin</strong> if you’re using phone
          </li>
          <li>
            ensure <strong>GPS metadata</strong> is ON
          </li>
          <li>
            drone: supply <strong>height</strong>
          </li>
          <li>avoid foot shadows, fingers, strong reflections</li>
        </ol>

        <p>proving the point</p>

        <p>
          this is peak automation: you send images → our system produces
          meaningful, interpretable, mathematically correct sediment statistics.
          no sieves. no ovens. no lab. no waiting. just science in seconds.
        </p>
      </section>
    </main>
  );
}
