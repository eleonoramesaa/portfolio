---
kind: role
order: 3
company: Breakthrough Tech AI/ML Fellowship
role: Fellow · Cornell University
dates: Apr 2025 – Present
stack: [Python, scikit-learn, Keras, pandas]

headline:
  neutral: Two end-to-end ML pipelines, from raw data to a written report.
  product: When is a neural network worth losing interpretability?
  engineering: KNN, Gaussian Naive Bayes, logistic regression and a Keras network, end to end.

writeup:
  neutral: |
    In the fellowship I built and evaluated a KNN and Gaussian Naive Bayes classification
    pipeline on a Pokémon attribute dataset, covering preprocessing, training and
    evaluation, and delivered it as a written report and presentation.

    I then compared a logistic regression baseline against a Keras neural network on Census
    Income data, weighing accuracy against interpretability.
  product: |
    **Challenge.** A more complex model isn't automatically a better choice. Someone has to
    explain its decisions.

    **Action.** On Census Income data I set a logistic regression baseline, then a Keras
    neural network, and compared them on accuracy *and* on how well each one's
    behavior could be explained.

    **Result.** A side-by-side read on what the extra accuracy costs in explainability,
    and when the simpler model is the better call.
  engineering: |
    **Pipeline 1:** preprocessing a Pokémon attribute dataset, then training and evaluating
    **KNN** and **Gaussian Naive Bayes** classifiers, delivered as a report and presentation.

    **Pipeline 2:** binary classification on Census Income data, comparing a **logistic
    regression** baseline with a **Keras** neural network on accuracy and interpretability.

diagrams:
  - title: How I framed the comparison
    lens: product
    steps:
      - { label: Question, text: "Is the extra accuracy worth less explainability?" }
      - { label: Baseline, text: "Logistic regression, which is easy to explain." }
      - { label: Challenger, text: "Keras neural network." }
      - { label: Decide, text: "Compare accuracy against interpretability." }
  - title: The classification pipeline
    lens: engineering
    steps:
      - { label: Data, text: "Pokémon attribute dataset." }
      - { label: Preprocess, text: "Clean, encode and split." }
      - { label: Train, text: "KNN and Gaussian Naive Bayes." }
      - { label: Evaluate, text: "Metrics → written report and presentation." }

photos:
  - { src: "", alt: "Breakthrough Tech fellowship", note: "fellowship" }
---
