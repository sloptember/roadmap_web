// The sample roadmap added on first visit (same file as the desktop app).
window.SAMPLE_ROADMAP = {
  "format": "roadmap-app/v1",
  "title": "Statistics",
  "description": "From descriptive statistics to Bayesian methods and experiments. A sample roadmap you can edit or delete.",
  "nodes": [
    {
      "key": 1,
      "title": "Basic Stats",
      "description": "The vocabulary of data: summaries, spread and visualisation.\n\nGood overall resource: [Khan Academy – Statistics & Probability](https://www.khanacademy.org/math/statistics-probability)",
      "tasks": [
        {
          "title": "Mean, median and mode",
          "description": "Know when each one is the better summary (hint: outliers and skew).",
          "done": true
        },
        {
          "title": "Variance and standard deviation",
          "description": "Why we square deviations, and why the sample variance divides by n − 1.",
          "done": true
        },
        {
          "title": "Percentiles, quartiles and IQR",
          "description": "Read and draw a box plot."
        },
        {
          "title": "Histograms and density plots",
          "description": "Play with bin widths and see how the picture changes."
        },
        {
          "title": "Correlation vs. causation",
          "description": "Pearson's r, and why a high correlation doesn't imply causation."
        }
      ]
    },
    {
      "key": 2,
      "title": "Probability & Distributions",
      "description": "Interactive visual intro: [Seeing Theory](https://seeing-theory.brown.edu/)",
      "tasks": [
        {
          "title": "Probability rules and conditional probability",
          "description": "Addition and multiplication rules, independence."
        },
        {
          "title": "Bayes' theorem",
          "description": "Work through the classic medical-test example by hand."
        },
        {
          "title": "Binomial and Poisson distributions",
          "description": ""
        },
        {
          "title": "Normal distribution and z-scores",
          "description": ""
        },
        {
          "title": "Law of large numbers and the CLT",
          "description": "Simulate it: average 1000 dice rolls many times and plot the averages."
        }
      ]
    },
    {
      "key": 3,
      "title": "Statistical Inference",
      "description": "Free textbook: [OpenIntro Statistics](https://www.openintro.org/book/os/)\n\nVideos: [StatQuest](https://www.youtube.com/@statquest)",
      "tasks": [
        {
          "title": "Sampling distributions and standard error",
          "description": ""
        },
        {
          "title": "Confidence intervals",
          "description": "What a 95% CI does and does **not** mean."
        },
        {
          "title": "Hypothesis tests and p-values",
          "description": ""
        },
        {
          "title": "t-tests and chi-square tests",
          "description": ""
        },
        {
          "title": "Type I/II errors and power",
          "description": ""
        }
      ]
    },
    {
      "key": 4,
      "title": "Bayesian Stats",
      "description": "Books:\n- [Think Bayes](https://allendowney.github.io/ThinkBayes2/)\n- [Bayes Rules!](https://www.bayesrulesbook.com/)",
      "tasks": [
        {
          "title": "Priors, likelihoods and posteriors",
          "description": ""
        },
        {
          "title": "Conjugate priors (Beta-Binomial)",
          "description": ""
        },
        {
          "title": "Credible intervals vs. confidence intervals",
          "description": ""
        },
        {
          "title": "MCMC intuition",
          "description": "Statistical Rethinking: https://xcelab.net/rm/"
        }
      ]
    },
    {
      "key": 5,
      "title": "Experiment Analysis",
      "description": "A/B tests in practice.",
      "tasks": [
        {
          "title": "Designing an A/B test",
          "description": "Choose the metric, unit of randomisation and duration."
        },
        {
          "title": "Sample size and power calculation",
          "description": "Calculator: [Evan Miller – sample size](https://www.evanmiller.org/ab-testing/sample-size.html)"
        },
        {
          "title": "Peeking and multiple testing",
          "description": ""
        },
        {
          "title": "Variance reduction (CUPED)",
          "description": ""
        }
      ]
    },
    {
      "key": 6,
      "title": "Causal Inference",
      "description": "- [Causal Inference: The Mixtape](https://mixtape.scunning.com/)\n- [Causal Inference for the Brave and True](https://matheusfacure.github.io/python-causality-handbook/)",
      "tasks": [
        {
          "title": "Potential outcomes framework",
          "description": ""
        },
        {
          "title": "DAGs and confounding",
          "description": ""
        },
        {
          "title": "Difference-in-differences",
          "description": ""
        },
        {
          "title": "Instrumental variables",
          "description": ""
        }
      ]
    }
  ],
  "edges": [
    [
      1,
      2
    ],
    [
      2,
      3
    ],
    [
      2,
      4
    ],
    [
      3,
      5
    ],
    [
      3,
      4
    ],
    [
      5,
      6
    ],
    [
      4,
      6
    ]
  ]
};
