---
kind: role
order: 3
company: Breakthrough Tech AI/ML Fellowship
role: Fellow · Cornell University
dates: Apr 2025 – Present
stack: [Python, scikit-learn, Keras, pandas]

headline:
  neutral: Two ML pipelines, from raw data to a written report.
  product: When is a neural network worth losing interpretability?
  engineering: KNN, Gaussian Naive Bayes, logistic regression and a Keras network.

writeup:
  neutral: |
    I built a KNN and Gaussian Naive Bayes classification pipeline on a Pokémon attribute
    dataset, from preprocessing through training and evaluation, and presented the results
    in a written report and a presentation.

    Then I compared a logistic regression baseline with a Keras neural network on Census
    Income data, looking at accuracy and at how easy each model was to interpret.
  product: |
    A neural network can beat a simpler model on accuracy and still be the wrong pick if
    nobody can explain its decisions. I tested that trade-off on Census Income data,
    comparing a logistic regression baseline with a Keras neural network on accuracy and
    on how well I could explain each one's predictions.

    The result is a side-by-side view of how much interpretability the extra accuracy
    costs.
  engineering: |
    The first pipeline preprocesses a Pokémon attribute dataset, then trains and evaluates
    KNN and Gaussian Naive Bayes classifiers. I wrote it up as a report and presentation.

    The second is binary classification on Census Income data: a logistic regression
    baseline against a Keras neural network, compared on accuracy and interpretability.

diagrams:
  - title: How I framed the comparison
    lens: product
    steps:
      - { label: Question, text: "Is the extra accuracy worth less explainability?" }
      - { label: Baseline, text: "Logistic regression, which is easy to explain." }
      - { label: Challenger, text: "A Keras neural network." }
      - { label: Decide, text: "Compare accuracy against interpretability." }
  - title: The classification pipeline
    lens: engineering
    steps:
      - { label: Data, text: "Pokémon attribute dataset." }
      - { label: Preprocess, text: "Clean, encode and split." }
      - { label: Train, text: "KNN and Gaussian Naive Bayes." }
      - { label: Evaluate, text: "Score the models, then write the report and presentation." }

photos:
  - { src: "", alt: "Breakthrough Tech fellowship", note: "fellowship" }
---
