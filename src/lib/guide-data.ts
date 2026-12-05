// ─── Learning guide — concepts & references, topic by topic ─────────────────
// A reference library that complements the 32-week plan: each topic explains
// the core ideas in plain words, lists the key terms, and links the best
// sources (free first). Topics are ordered so each builds on the previous ones.
//
// Sources reuse a week's resource (via `ref`) when it is the same link, so a
// tick in the Guide and a tick in the Roadmap are the same tick.
// Links verified with `npm run check-links`.

import { WEEKS, r, type Resource } from "@/lib/plan-data";

export type GuidePartId = "foundations" | "deep-learning" | "llms" | "apps" | "production" | "beyond";

export interface GuidePart {
  id: GuidePartId;
  name: string;
  blurb: string;
}

export interface Concept {
  term: string;
  def: string;
}

export interface GuideTopic {
  id: string;
  part: GuidePartId;
  title: string;
  summary: string;
  concepts: Concept[];
  sources: Resource[];
  /** Plan weeks where this topic is practised. */
  weeks?: number[];
}

export const GUIDE_PARTS: GuidePart[] = [
  {
    id: "foundations",
    name: "Foundations",
    blurb: "The maths and core ideas every later topic leans on.",
  },
  {
    id: "deep-learning",
    name: "Deep learning",
    blurb: "Neural networks: how they learn, and how to train them well.",
  },
  {
    id: "llms",
    name: "Large language models",
    blurb: "From attention to ChatGPT-style assistants — and how to run and adapt them.",
  },
  {
    id: "apps",
    name: "Building AI applications",
    blurb: "Retrieval, documents, multimodal inputs, agents — and proving it works.",
  },
  {
    id: "production",
    name: "Production & responsibility",
    blurb: "Running ML/LLM systems for real: operations, security, safety and governance.",
  },
  {
    id: "beyond",
    name: "Beyond the core",
    blurb: "Neighbouring fields worth knowing, and how to keep up.",
  },
];

const byId = new Map(WEEKS.flatMap((w) => w.resources).map((x) => [x.id, x]));

/** A new source, defined here. Later topics can `ref` it by id. */
const src = (...args: Parameters<typeof r>): Resource => {
  const x = r(...args);
  byId.set(x.id, x);
  return x;
};

/** Reuse a resource from the weekly plan or an earlier topic (shares its done-tick). */
const ref = (id: string): Resource => {
  const found = byId.get(id);
  if (!found) throw new Error(`guide-data: unknown resource "${id}" (define it before referencing it)`);
  return found;
};

export const GUIDE: GuideTopic[] = [
  // ── Foundations ────────────────────────────────────────────────────────────
  {
    id: "math",
    part: "foundations",
    title: "Maths for machine learning",
    summary:
      "ML is applied linear algebra, calculus and probability. You don't need proofs — you need intuition for what vectors, matrices, gradients and distributions mean, because every model is a function of matrices tuned by following gradients to fit data that is uncertain.",
    concepts: [
      { term: "Vector / matrix", def: "Lists and grids of numbers. Data points are vectors; a layer of a model is a matrix that transforms them." },
      { term: "Dot product", def: "Multiply-and-sum of two vectors; measures how aligned they are. The core operation of attention and similarity search." },
      { term: "Derivative / gradient", def: "How much the output changes when an input nudges. The gradient is the vector of these for every parameter." },
      { term: "Chain rule", def: "The derivative of a composition is the product of derivatives — what backpropagation computes." },
      { term: "Probability distribution", def: "How likely each outcome is. A language model outputs one over the next token." },
      { term: "Expectation, variance", def: "The average outcome and how spread out outcomes are." },
      { term: "Bayes' theorem", def: "How to update a belief given evidence: P(A|B) = P(B|A)·P(A)/P(B)." },
    ],
    sources: [
      src("essence-of-linear-algebra", "video", "free", "Essence of linear algebra", "3Blue1Brown", "https://www.3blue1brown.com/topics/linear-algebra", "Best visual intuition for vectors, matrices and transformations. Watch first."),
      src("essence-of-calculus", "video", "free", "Essence of calculus", "3Blue1Brown", "https://www.3blue1brown.com/topics/calculus", "Derivatives and the chain rule, visually."),
      src("mathematics-for-machine-learning", "book", "free", "Mathematics for Machine Learning", "Deisenroth, Faisal & Ong — free PDF", "https://mml-book.github.io/", "The reference text: linear algebra, calculus, probability, then the ML that uses them."),
      src("seeing-theory", "post", "free", "Seeing Theory — visual probability & statistics", "Brown University", "https://seeing-theory.brown.edu/", "Interactive introduction to probability, distributions and inference."),
      src("khan-academy-statistics-probability", "course", "free", "Statistics & probability", "Khan Academy", "https://www.khanacademy.org/math/statistics-probability", "Fill any gaps in the basics at your own pace."),
      src("think-stats", "book", "free", "Think Stats (3rd ed.)", "Allen B. Downey — free online", "https://allendowney.github.io/ThinkStats/", "Statistics for programmers, taught with Python code."),
    ],
    weeks: [9],
  },
  {
    id: "ml-basics",
    part: "foundations",
    title: "What machine learning is",
    summary:
      "Instead of writing rules, you show a model examples and it learns a function from inputs to outputs by minimising a loss. The central problem is generalisation: doing well on new data, not just memorising the training set.",
    concepts: [
      { term: "Supervised learning", def: "Learning from labelled examples (input → known answer): classification and regression." },
      { term: "Unsupervised learning", def: "Finding structure without labels: clustering, dimensionality reduction." },
      { term: "Self-supervised learning", def: "Labels come from the data itself, e.g. predicting the next word. How LLMs are pretrained." },
      { term: "Loss function", def: "A number measuring how wrong the predictions are; training minimises it." },
      { term: "Gradient descent", def: "Repeatedly nudging parameters against the gradient of the loss to reduce it." },
      { term: "Overfitting / underfitting", def: "Memorising noise in the training data vs. being too simple to capture the pattern." },
      { term: "Bias–variance trade-off", def: "Simple models err consistently (bias); flexible ones are sensitive to the sample (variance)." },
      { term: "Train / validation / test split", def: "Fit on train, tune on validation, report once on untouched test data." },
      { term: "Regularisation", def: "Penalties or constraints (L1/L2, dropout, early stopping) that discourage overfitting." },
    ],
    sources: [
      ref("ml-crash-course"),
      ref("machine-learning-specialization"),
      ref("introduction-to-statistical-learning-python"),
      ref("mlu-explain-visual-explainers"),
      src("mlu-explain-bias-variance", "post", "free", "The Bias–Variance Tradeoff", "MLU-Explain", "https://mlu-explain.github.io/bias-variance/", "Interactive explainer of the single most important idea in ML."),
      src("rules-of-machine-learning", "docs", "free", "Rules of Machine Learning", "Google", "https://developers.google.com/machine-learning/guides/rules-of-ml", "43 hard-won engineering rules for real ML products."),
      src("cs229-lecture-notes", "course", "free", "CS229 Machine Learning — course materials", "Stanford", "https://cs229.stanford.edu/", "The rigorous university version, when you want the maths behind the methods."),
    ],
    weeks: [9, 10],
  },
  {
    id: "data-features",
    part: "foundations",
    title: "Data preparation & feature engineering",
    summary:
      "Most model quality comes from the data. Cleaning, splitting correctly, encoding categories, scaling numbers and creating informative features usually beats switching algorithms — and getting the split wrong silently invalidates every result.",
    concepts: [
      { term: "Feature", def: "An input variable the model sees, e.g. age, price, word counts." },
      { term: "One-hot / target encoding", def: "Turning categories into numbers the model can use." },
      { term: "Scaling / normalisation", def: "Putting numeric features on comparable ranges; matters for distance- and gradient-based models." },
      { term: "Missing values / imputation", def: "Filling gaps (mean, median, model-based) or flagging them explicitly." },
      { term: "Data leakage", def: "Information from the future or the test set sneaking into training, giving falsely great scores." },
      { term: "Pipeline", def: "Chaining preprocessing and the model so the exact same steps run in training and in production." },
      { term: "Class imbalance", def: "When one class is rare; needs suitable metrics, resampling or class weights." },
    ],
    sources: [
      ref("kaggle-learn-feature-engineering"),
      src("kaggle-learn-data-cleaning", "course", "free", "Data Cleaning", "Kaggle Learn", "https://www.kaggle.com/learn/data-cleaning", "Missing values, scaling, parsing dates, inconsistent entries."),
      src("kaggle-data-leakage", "course", "free", "Data leakage (Intermediate ML lesson)", "Kaggle Learn", "https://www.kaggle.com/code/alexisbcook/data-leakage", "Short, concrete lesson on the most common way ML results lie."),
      src("scikit-learn-common-pitfalls", "docs", "free", "Common pitfalls and recommended practices", "scikit-learn", "https://scikit-learn.org/stable/common_pitfalls.html", "Inconsistent preprocessing, leakage and randomness — with fixes."),
      src("scikit-learn-preprocessing", "docs", "free", "Preprocessing data", "scikit-learn", "https://scikit-learn.org/stable/modules/preprocessing.html", "Scalers, encoders and transformers, and how to put them in a Pipeline."),
      ref("python-for-data-analysis-3rd-ed"),
    ],
    weeks: [10, 11, 12],
  },
  {
    id: "classical-ml",
    part: "foundations",
    title: "Classical ML algorithms",
    summary:
      "Before deep learning: linear models, decision trees and their ensembles, nearest neighbours, SVMs, clustering and PCA. On tabular business data, gradient-boosted trees are still usually the strongest baseline — know them well.",
    concepts: [
      { term: "Linear / logistic regression", def: "A weighted sum of features; logistic adds a sigmoid to output a probability." },
      { term: "Decision tree", def: "A flowchart of feature thresholds learned from data. Easy to read, prone to overfit alone." },
      { term: "Random forest", def: "Many trees on random subsets of data and features, averaged (bagging)." },
      { term: "Gradient boosting (XGBoost, LightGBM)", def: "Trees added one at a time, each correcting the errors of the ones before." },
      { term: "k-nearest neighbours", def: "Predict from the most similar training examples." },
      { term: "k-means clustering", def: "Group points around k centres by repeatedly assigning and re-centring." },
      { term: "PCA", def: "Rotate data onto the few directions that capture most of its variance." },
    ],
    sources: [
      src("statquest-machine-learning-videos", "video", "free", "StatQuest — video index (ML section)", "Josh Starmer", "https://statquest.org/video-index/", "Clear, short videos on nearly every algorithm here, indexed by topic."),
      src("statquest-decision-trees", "video", "free", "Decision and Classification Trees, Clearly Explained", "StatQuest", "https://www.youtube.com/watch?v=_L39rN6gz7Y", "Start with trees; random forests and boosting build on them."),
      ref("statquest-xgboost-series"),
      src("scikit-learn-choosing-estimator", "docs", "free", "Choosing the right estimator (ML map)", "scikit-learn", "https://scikit-learn.org/stable/machine_learning_map.html", "A flowchart for picking an algorithm."),
      ref("hands-on-ml-3rd-ed-free-notebooks"),
      src("xgboost-paper", "paper", "free", "XGBoost: A Scalable Tree Boosting System", "Chen & Guestrin, 2016", "https://arxiv.org/abs/1603.02754", "The paper behind the most-used tabular model."),
      src("why-trees-beat-deep-learning-tabular", "paper", "free", "Why do tree-based models still outperform deep learning on tabular data?", "Grinsztajn et al., 2022", "https://arxiv.org/abs/2207.08815", "Evidence for reaching for boosted trees first on tables."),
    ],
    weeks: [10, 11, 12],
  },
  {
    id: "ml-evaluation",
    part: "foundations",
    title: "Evaluating ML models",
    summary:
      "A model is only as good as the way you measure it. Pick metrics that match the business cost of each kind of mistake, validate in a way that mimics production (time splits for time data), and compare against a simple baseline.",
    concepts: [
      { term: "Accuracy", def: "Share of correct predictions — misleading when classes are imbalanced." },
      { term: "Precision / recall", def: "Of the items flagged, how many were right / of the true items, how many were found." },
      { term: "F1 score", def: "Harmonic mean of precision and recall." },
      { term: "ROC-AUC / PR-AUC", def: "Threshold-free ranking quality; PR-AUC is more informative for rare positives." },
      { term: "RMSE / MAE", def: "Typical error size for regression; RMSE punishes large errors more." },
      { term: "Cross-validation", def: "Rotate which slice is held out to get a more reliable estimate." },
      { term: "Calibration", def: "Whether a predicted 70% really happens about 70% of the time." },
      { term: "Baseline", def: "The simplest reasonable model (e.g. predict the mean); anything worse is broken." },
    ],
    sources: [
      src("scikit-learn-model-evaluation", "docs", "free", "Metrics and scoring", "scikit-learn", "https://scikit-learn.org/stable/modules/model_evaluation.html", "Every standard metric, what it means and when to use it."),
      src("mlu-explain-precision-recall", "post", "free", "Precision & Recall", "MLU-Explain", "https://mlu-explain.github.io/precision-recall/", "Interactive and concise."),
      src("mlu-explain-roc-auc", "post", "free", "ROC & AUC", "MLU-Explain", "https://mlu-explain.github.io/roc-auc/", "What the curve means and how thresholds move along it."),
      src("mlu-explain-cross-validation", "post", "free", "Cross-Validation", "MLU-Explain", "https://mlu-explain.github.io/cross-validation/", "K-fold and friends, visually."),
      src("mlcc-classification", "course", "free", "Classification: thresholds, confusion matrix, ROC", "Google ML Crash Course", "https://developers.google.com/machine-learning/crash-course/classification", "Hands-on module with exercises."),
      ref("scikit-learn-user-guide-model-selection"),
    ],
    weeks: [9, 10, 11],
  },

  // ── Deep learning ──────────────────────────────────────────────────────────
  {
    id: "neural-networks",
    part: "deep-learning",
    title: "Neural networks & backpropagation",
    summary:
      "A neural network stacks simple layers — a matrix multiply plus a non-linearity — so it can represent very complex functions. Backpropagation applies the chain rule to compute how every weight affects the loss, and gradient descent uses that to improve them.",
    concepts: [
      { term: "Neuron / layer", def: "Weighted sum of inputs plus a bias, passed through an activation; a layer is many in parallel." },
      { term: "Activation function", def: "The non-linearity (ReLU, GELU, sigmoid). Without it, stacked layers collapse into one linear map." },
      { term: "Forward pass", def: "Computing the output (and loss) from the input." },
      { term: "Backpropagation", def: "Walking the computation backwards with the chain rule to get every parameter's gradient." },
      { term: "Optimizer (SGD, Adam)", def: "The rule that turns gradients into parameter updates; Adam adapts the step size per parameter." },
      { term: "Learning rate", def: "Step size of each update — the single most important hyper-parameter." },
      { term: "Epoch / batch", def: "One pass over the training data / the subset used for one update." },
    ],
    sources: [
      ref("3b1b-neural-networks"),
      ref("micrograd-spelled-out-intro"),
      ref("nn-zero-to-hero-code-exercises"),
      src("neural-networks-and-deep-learning-nielsen", "book", "free", "Neural Networks and Deep Learning", "Michael Nielsen — free online", "http://neuralnetworksanddeeplearning.com/", "Gentle, code-driven book that derives backprop step by step."),
      src("tensorflow-playground", "tool", "free", "Neural network playground", "TensorFlow", "https://playground.tensorflow.org/", "Train a tiny network in the browser and watch it learn."),
      src("cs231n-backprop-notes", "docs", "free", "Backpropagation, intuitions", "Stanford CS231n notes", "https://cs231n.github.io/optimization-2/", "Short, precise notes on gradients through computational graphs."),
      src("adam-paper", "paper", "free", "Adam: A Method for Stochastic Optimization", "Kingma & Ba, 2014", "https://arxiv.org/abs/1412.6980", "The default optimizer in deep learning."),
    ],
    weeks: [16],
  },
  {
    id: "training-deep-learning",
    part: "deep-learning",
    title: "Training deep networks in practice (PyTorch)",
    summary:
      "Knowing the theory isn't enough: you need a framework (PyTorch), GPUs, and the craft of getting training to work — data loaders, the training loop, normalisation, initialisation, debugging a loss that won't go down, and tuning.",
    concepts: [
      { term: "Tensor", def: "PyTorch's n-dimensional array that can live on a GPU and track gradients." },
      { term: "Autograd", def: "Automatic differentiation: PyTorch records operations and computes gradients for you." },
      { term: "Training loop", def: "For each batch: forward, loss, backward, optimizer step, zero gradients." },
      { term: "Normalisation (batch / layer norm)", def: "Re-centring and re-scaling activations to keep training stable." },
      { term: "Dropout", def: "Randomly zeroing activations during training to reduce overfitting." },
      { term: "Mixed precision", def: "Using 16-bit numbers where safe to train faster with less memory." },
      { term: "Hyper-parameter tuning", def: "Searching learning rate, batch size, etc. on the validation set." },
    ],
    sources: [
      src("pytorch-learn-the-basics", "docs", "free", "Learn the Basics", "PyTorch tutorials", "https://docs.pytorch.org/tutorials/beginner/basics/intro.html", "Official tutorial: tensors, datasets, models, autograd, optimisation, saving."),
      src("learnpytorch-io", "course", "free", "Zero to Mastery: Learn PyTorch for Deep Learning", "Daniel Bourke — free online book", "https://www.learnpytorch.io/", "Very beginner-friendly, project-based PyTorch course."),
      src("fastai-practical-deep-learning", "course", "free", "Practical Deep Learning for Coders", "fast.ai", "https://course.fast.ai/", "Top-down: train real models in lesson 1, then open the box."),
      src("dive-into-deep-learning", "book", "free", "Dive into Deep Learning", "Zhang, Lipton, Li & Smola — free online", "https://d2l.ai/", "Interactive textbook with runnable code for every chapter."),
      src("understanding-deep-learning-prince", "book", "free", "Understanding Deep Learning", "Simon J. D. Prince — free PDF", "https://udlbook.github.io/udlbook/", "Modern, beautifully illustrated textbook (2023), up to transformers and diffusion."),
      src("karpathy-recipe-training-neural-networks", "post", "free", "A Recipe for Training Neural Networks", "Andrej Karpathy", "https://karpathy.github.io/2019/04/25/recipe/", "The practical checklist for when training doesn't work."),
      src("deep-learning-tuning-playbook", "repo", "free", "Deep Learning Tuning Playbook", "Google Research", "https://github.com/google-research/tuning_playbook", "A systematic process for tuning hyper-parameters."),
      src("deep-learning-book-goodfellow", "book", "free", "Deep Learning", "Goodfellow, Bengio & Courville — free online", "https://www.deeplearningbook.org/", "The classic reference for the theory."),
    ],
    weeks: [16],
  },
  {
    id: "computer-vision",
    part: "deep-learning",
    title: "Convolutional networks & computer vision",
    summary:
      "Convolutions slide small learned filters over an image, so the same pattern detector works everywhere. Stacked, they learn edges, then textures, then objects. This is the background for image classification, detection, segmentation — and for OCR.",
    concepts: [
      { term: "Convolution", def: "Sliding a small filter over the input and taking dot products at each position." },
      { term: "Pooling / stride", def: "Down-sampling so later layers see larger areas." },
      { term: "Receptive field", def: "The region of the input that affects one output unit." },
      { term: "Residual connection", def: "Adding a layer's input to its output; lets very deep networks train (ResNet)." },
      { term: "Transfer learning", def: "Starting from a model pretrained on a big dataset and fine-tuning it on yours." },
      { term: "Detection / segmentation", def: "Finding boxes around objects / labelling every pixel." },
    ],
    sources: [
      src("cs231n", "course", "free", "CS231n: Deep Learning for Computer Vision — notes", "Stanford", "https://cs231n.github.io/", "The standard course notes for CNNs."),
      src("3b1b-convolution", "video", "free", "But what is a convolution?", "3Blue1Brown", "https://www.youtube.com/watch?v=KuXjwB4LzSA", "Intuition for convolution across images, signals and probability."),
      src("cnn-explainer", "tool", "free", "CNN Explainer", "Georgia Tech Polo Club", "https://poloclub.github.io/cnn-explainer/", "Interactive visualisation of every layer of a small CNN."),
      src("d2l-cnn-chapter", "book", "free", "Convolutional Neural Networks (chapter)", "Dive into Deep Learning", "https://d2l.ai/chapter_convolutional-neural-networks/index.html", "From convolution to LeNet, with code."),
      src("resnet-paper", "paper", "free", "Deep Residual Learning for Image Recognition (ResNet)", "He et al., 2015", "https://arxiv.org/abs/1512.03385", "Residual connections — now in every transformer too."),
    ],
  },
  {
    id: "sequences-embeddings",
    part: "deep-learning",
    title: "Sequences, word embeddings & the road to attention",
    summary:
      "Text is a sequence of discrete symbols. Embeddings map each word to a dense vector where similar meanings end up close together. Recurrent networks read sequences step by step; attention was invented to let a model look back at any earlier position — which led to the transformer.",
    concepts: [
      { term: "Embedding", def: "A learned dense vector that represents a token, word, sentence or item." },
      { term: "word2vec", def: "Learns word embeddings by predicting nearby words; famous for king − man + woman ≈ queen." },
      { term: "RNN / LSTM", def: "Networks that process a sequence one step at a time, carrying a hidden state." },
      { term: "Vanishing gradients", def: "Gradients shrinking over long sequences, so early inputs stop influencing learning." },
      { term: "Encoder–decoder (seq2seq)", def: "One network reads the input, another writes the output, e.g. translation." },
      { term: "Attention", def: "Each output position takes a weighted average over all input positions, weights learned from content." },
    ],
    sources: [
      ref("the-illustrated-word2vec"),
      src("understanding-lstms-colah", "post", "free", "Understanding LSTM Networks", "Christopher Olah", "https://colah.github.io/posts/2015-08-Understanding-LSTMs/", "The classic diagrams-first explanation."),
      src("unreasonable-effectiveness-of-rnns", "post", "free", "The Unreasonable Effectiveness of Recurrent Neural Networks", "Andrej Karpathy", "https://karpathy.github.io/2015/05/21/rnn-effectiveness/", "Character-level language models — a direct ancestor of GPT."),
      src("illustrated-seq2seq-attention", "post", "free", "Visualizing a Neural Machine Translation Model (seq2seq with attention)", "Jay Alammar", "https://jalammar.github.io/visualizing-neural-machine-translation-mechanics-of-seq2seq-models-with-attention/", "Where attention came from, animated."),
      src("word2vec-paper", "paper", "free", "Efficient Estimation of Word Representations in Vector Space (word2vec)", "Mikolov et al., 2013", "https://arxiv.org/abs/1301.3781", "The paper that made embeddings mainstream."),
      src("bahdanau-attention-paper", "paper", "free", "Neural Machine Translation by Jointly Learning to Align and Translate", "Bahdanau, Cho & Bengio, 2014", "https://arxiv.org/abs/1409.0473", "The original attention mechanism."),
      src("cs224n", "course", "free", "CS224N: Natural Language Processing with Deep Learning", "Stanford", "https://web.stanford.edu/class/cs224n/", "Full NLP course: embeddings, RNNs, transformers, LLMs."),
    ],
    weeks: [15, 16],
  },

  // ── Large language models ──────────────────────────────────────────────────
  {
    id: "transformers",
    part: "llms",
    title: "Transformers & attention",
    summary:
      "The transformer drops recurrence and uses only attention, so it processes all positions in parallel and scales to huge data. A GPT-style LLM is a stack of transformer blocks trained to predict the next token. Understand self-attention, multi-head attention and the residual stream and the rest of the LLM world makes sense.",
    concepts: [
      { term: "Self-attention", def: "Every token builds a query, key and value; it mixes in other tokens' values weighted by query·key similarity." },
      { term: "Multi-head attention", def: "Several attention operations in parallel, each free to focus on different relationships." },
      { term: "Causal mask", def: "Stops a token attending to later tokens, so the model can be trained to predict the next one." },
      { term: "Positional encoding (e.g. RoPE)", def: "Injects word order, which attention alone ignores." },
      { term: "MLP / feed-forward block", def: "The per-token network between attention layers; where much factual knowledge seems to be stored." },
      { term: "Residual stream", def: "The running vector per token that every layer reads from and adds to." },
      { term: "Context window", def: "The maximum number of tokens the model can attend over at once." },
    ],
    sources: [
      ref("transformers-the-tech-behind-llms-ch-5"),
      ref("attention-in-transformers-step-by-step-ch-6"),
      src("3b1b-how-llms-store-facts", "video", "free", "How might LLMs store facts (Ch. 7)", "3Blue1Brown", "https://www.youtube.com/watch?v=9-Jl0dxWQs8", "The MLP blocks, and what they might be doing."),
      ref("the-illustrated-transformer"),
      src("transformer-explainer", "tool", "free", "Transformer Explainer", "Georgia Tech Polo Club", "https://poloclub.github.io/transformer-explainer/", "Run GPT-2 in your browser and inspect every step."),
      src("llm-visualization-bbycroft", "tool", "free", "LLM Visualization", "Brendan Bycroft", "https://bbycroft.net/llm", "3D walkthrough of every operation inside a GPT."),
      src("attention-is-all-you-need", "paper", "free", "Attention Is All You Need", "Vaswani et al., 2017", "https://arxiv.org/abs/1706.03762", "The transformer paper. Read it after the visual explainers."),
      src("annotated-transformer", "post", "free", "The Annotated Transformer", "Harvard NLP", "https://nlp.seas.harvard.edu/annotated-transformer/", "The paper, line by line, as working PyTorch code."),
      src("transformer-family-v2", "post", "free", "The Transformer Family, Version 2.0", "Lilian Weng", "https://lilianweng.github.io/posts/2023-01-27-the-transformer-family-v2/", "Survey of the many transformer variants and improvements."),
      ref("let-s-build-gpt-from-scratch-in-code-spelled-out"),
      ref("llm-course-chapters-1-3"),
    ],
    weeks: [15, 16],
  },
  {
    id: "tokenization",
    part: "llms",
    title: "Tokenization",
    summary:
      "LLMs don't see characters or words; they see tokens — chunks produced by an algorithm like byte-pair encoding. Tokenization explains many odd behaviours (spelling, arithmetic, non-English costs) and determines what you pay, since APIs bill per token.",
    concepts: [
      { term: "Token", def: "The unit an LLM reads and writes: often a word piece. ~4 English characters on average." },
      { term: "Byte-pair encoding (BPE)", def: "Start from bytes and repeatedly merge the most frequent adjacent pair into a new token." },
      { term: "Vocabulary", def: "The fixed set of tokens a model knows; typically 32k–200k entries." },
      { term: "Special tokens", def: "Markers like end-of-text or chat-role delimiters the model is trained to respect." },
      { term: "Token budget", def: "Prompt + output must fit in the context window, and both are billed." },
    ],
    sources: [
      ref("karpathy-gpt-tokenizer"),
      src("minbpe", "repo", "free", "minbpe", "Andrej Karpathy", "https://github.com/karpathy/minbpe", "Minimal, readable BPE implementation that goes with the video."),
      src("hf-llm-course-tokenizers", "course", "free", "LLM Course — The 🤗 Tokenizers library (ch. 6)", "Hugging Face", "https://huggingface.co/learn/llm-course/chapter6/1", "BPE, WordPiece and Unigram, and training your own tokenizer."),
      src("tiktoken", "repo", "free", "tiktoken", "OpenAI", "https://github.com/openai/tiktoken", "Fast BPE tokenizer used by OpenAI models — count tokens in your code."),
      src("tiktokenizer", "tool", "free", "Tiktokenizer", "tiktokenizer.vercel.app", "https://tiktokenizer.vercel.app/", "Paste text and see exactly how different models split it."),
      src("bpe-subword-paper", "paper", "free", "Neural Machine Translation of Rare Words with Subword Units", "Sennrich, Haddow & Birch, 2015", "https://arxiv.org/abs/1508.07909", "Introduced BPE for neural language models."),
    ],
    weeks: [15, 16],
  },
  {
    id: "pretraining",
    part: "llms",
    title: "Pretraining & scaling laws",
    summary:
      "A base model is created by training a transformer to predict the next token on trillions of tokens of text. Performance improves predictably with more parameters, data and compute (scaling laws), which is why data quality and compute budgets dominate frontier LLM development.",
    concepts: [
      { term: "Base (foundation) model", def: "The raw next-token predictor after pretraining, before it is taught to follow instructions." },
      { term: "Next-token prediction", def: "The pretraining objective: maximise the probability of each actual next token." },
      { term: "Scaling laws", def: "Loss falls as a smooth power law in model size, data and compute." },
      { term: "Compute-optimal (Chinchilla)", def: "For a fixed compute budget, grow parameters and training tokens roughly together (~20 tokens per parameter)." },
      { term: "Emergent / in-context learning", def: "Large models can do new tasks from examples in the prompt, without weight updates." },
      { term: "Data mixture & filtering", def: "Choosing and cleaning the web, code and books data; a major driver of quality." },
    ],
    sources: [
      ref("intro-to-large-language-models"),
      ref("deep-dive-into-llms-like-chatgpt"),
      src("nanogpt", "repo", "free", "nanoGPT", "Andrej Karpathy", "https://github.com/karpathy/nanoGPT", "The simplest repo for training medium-sized GPTs; reproduce GPT-2 (124M)."),
      ref("llms-from-scratch-free-code-repo"),
      src("gpt3-paper", "paper", "free", "Language Models are Few-Shot Learners (GPT-3)", "Brown et al., 2020", "https://arxiv.org/abs/2005.14165", "Scale gives in-context learning."),
      src("scaling-laws-paper", "paper", "free", "Scaling Laws for Neural Language Models", "Kaplan et al., 2020", "https://arxiv.org/abs/2001.08361", "The original scaling-law study."),
      src("chinchilla-paper", "paper", "free", "Training Compute-Optimal Large Language Models (Chinchilla)", "Hoffmann et al., 2022", "https://arxiv.org/abs/2203.15556", "Most models were undertrained — use more data."),
      src("fineweb-blogpost", "post", "free", "FineWeb: decanting the web for the finest text data at scale", "Hugging Face", "https://huggingface.co/spaces/HuggingFaceFW/blogpost-fineweb-v1", "How a modern pretraining dataset is built and filtered."),
      src("ultrascale-playbook", "book", "free", "The Ultra-Scale Playbook: Training LLMs on GPU Clusters", "Hugging Face", "https://huggingface.co/spaces/nanotron/ultrascale-playbook", "Data, tensor and pipeline parallelism explained, with benchmarks."),
    ],
    weeks: [15, 16],
  },
  {
    id: "post-training",
    part: "llms",
    title: "Post-training: instruction tuning, RLHF & reasoning",
    summary:
      "A base model completes text; an assistant follows instructions. Post-training gets you there: supervised fine-tuning on example conversations, then preference optimisation (RLHF, DPO) so answers are more helpful and safer, and increasingly reinforcement learning on verifiable tasks to train step-by-step reasoning.",
    concepts: [
      { term: "Supervised fine-tuning (SFT)", def: "Training on curated prompt → ideal answer pairs." },
      { term: "Reward model", def: "A model trained on human comparisons to score which answer is better." },
      { term: "RLHF", def: "Reinforcement learning (often PPO) that pushes the model toward high-reward answers." },
      { term: "DPO", def: "Direct Preference Optimization: learns from chosen/rejected pairs without a separate reward model or RL loop." },
      { term: "Constitutional AI / RLAIF", def: "Using AI feedback guided by written principles instead of only human labels." },
      { term: "Reasoning models", def: "Trained with RL on checkable problems (maths, code) to produce long chains of thought before answering." },
    ],
    sources: [
      src("illustrating-rlhf", "post", "free", "Illustrating Reinforcement Learning from Human Feedback (RLHF)", "Hugging Face", "https://huggingface.co/blog/rlhf", "The clearest overview of the three-stage pipeline."),
      src("chip-huyen-rlhf", "post", "free", "RLHF: Reinforcement Learning from Human Feedback", "Chip Huyen", "https://huyenchip.com/2023/05/02/rlhf.html", "Why each stage exists and what it costs."),
      src("rlhf-book", "book", "free", "Reinforcement Learning from Human Feedback (book)", "Nathan Lambert — free online", "https://rlhfbook.com/", "Up-to-date, practical book on the whole post-training stack."),
      src("instructgpt-paper", "paper", "free", "Training language models to follow instructions with human feedback (InstructGPT)", "Ouyang et al., 2022", "https://arxiv.org/abs/2203.02155", "The recipe behind ChatGPT."),
      src("dpo-paper", "paper", "free", "Direct Preference Optimization", "Rafailov et al., 2023", "https://arxiv.org/abs/2305.18290", "Preference tuning without RL — now standard."),
      src("constitutional-ai-paper", "paper", "free", "Constitutional AI: Harmlessness from AI Feedback", "Bai et al. (Anthropic), 2022", "https://arxiv.org/abs/2212.08073", "Training with written principles and AI feedback."),
      src("deepseek-r1-paper", "paper", "free", "DeepSeek-R1: Incentivizing Reasoning Capability in LLMs via Reinforcement Learning", "DeepSeek-AI, 2025", "https://arxiv.org/abs/2501.12948", "How RL on verifiable rewards produces reasoning models."),
      src("hf-trl-docs", "docs", "free", "TRL — Transformer Reinforcement Learning", "Hugging Face", "https://huggingface.co/docs/trl/index", "The library for SFT, DPO, PPO and GRPO in practice."),
    ],
    weeks: [15],
  },
  {
    id: "prompting",
    part: "llms",
    title: "Prompting, structured output & tool calling",
    summary:
      "Prompting is programming the model with words: clear instructions, context, examples and output format. Add structured outputs (JSON schemas) and tool calling and an LLM becomes a reliable component in software rather than a chat box.",
    concepts: [
      { term: "System prompt", def: "Standing instructions that set role, rules and format for a conversation." },
      { term: "Few-shot prompting", def: "Showing a handful of input → output examples in the prompt." },
      { term: "Chain of thought", def: "Asking the model to reason step by step before answering; improves multi-step tasks." },
      { term: "Structured output", def: "Constraining the answer to a schema (e.g. JSON) your code can parse." },
      { term: "Tool / function calling", def: "The model returns a call to a function you defined; your code runs it and returns the result." },
      { term: "Temperature", def: "Randomness of sampling: low for consistent answers, higher for variety." },
    ],
    sources: [
      ref("prompt-engineering-interactive-tutorial"),
      src("claude-prompt-engineering-overview", "docs", "free", "Prompt engineering overview", "Anthropic docs", "https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/overview", "Concrete techniques, in the order to try them."),
      ref("prompt-engineering-guide"),
      src("lilian-weng-prompt-engineering", "post", "free", "Prompt Engineering", "Lilian Weng", "https://lilianweng.github.io/posts/2023-03-15-prompt-engineering/", "Research-grounded survey of prompting methods."),
      src("chain-of-thought-paper", "paper", "free", "Chain-of-Thought Prompting Elicits Reasoning in Large Language Models", "Wei et al., 2022", "https://arxiv.org/abs/2201.11903", "The paper that named the technique."),
      src("instructor-library", "tool", "free", "Instructor — structured outputs for LLMs", "Jason Liu", "https://python.useinstructor.com/", "Get validated Pydantic objects back from any LLM."),
      ref("openai-cookbook"),
    ],
    weeks: [17],
  },
  {
    id: "inference",
    part: "llms",
    title: "Inference: decoding, serving & optimisation",
    summary:
      "Inference is running a trained model. An LLM generates one token at a time, so speed is limited by memory bandwidth, and cost by how many requests share a GPU. Decoding settings shape the output; KV caching, batching, quantisation and speculative decoding make it fast and cheap.",
    concepts: [
      { term: "Autoregressive decoding", def: "Generate a token, append it, run again — one forward pass per output token." },
      { term: "Greedy / temperature / top-p", def: "Pick the most likely token / sharpen or flatten the distribution / sample only from the smallest set covering p of the probability." },
      { term: "Prefill vs. decode", def: "Processing the prompt in parallel (compute-bound) vs. generating tokens one by one (memory-bound)." },
      { term: "KV cache", def: "Storing each token's attention keys and values so they aren't recomputed every step." },
      { term: "Continuous batching / PagedAttention", def: "Serving many requests together and packing their KV caches efficiently (vLLM)." },
      { term: "Quantisation", def: "Storing weights in 8, 4 or fewer bits to cut memory and speed up inference with little quality loss." },
      { term: "Speculative decoding", def: "A small draft model proposes tokens; the big model checks several at once." },
      { term: "TTFT / throughput", def: "Time to first token (latency users feel) vs. tokens per second across all users (cost)." },
    ],
    sources: [
      src("hf-how-to-generate", "post", "free", "How to generate text: decoding methods", "Hugging Face", "https://huggingface.co/blog/how-to-generate", "Greedy, beam search, top-k and top-p, with examples."),
      src("hf-generation-strategies", "docs", "free", "Generation strategies", "Hugging Face Transformers docs", "https://huggingface.co/docs/transformers/generation_strategies", "Every decoding option, and the KV cache, in practice."),
      src("lilian-weng-inference-optimization", "post", "free", "Large Transformer Model Inference Optimization", "Lilian Weng", "https://lilianweng.github.io/posts/2023-01-10-inference-optimization/", "Survey of distillation, quantisation, pruning and sparsity."),
      ref("visual-guide-to-quantization"),
      src("pagedattention-vllm-paper", "paper", "free", "Efficient Memory Management for LLM Serving with PagedAttention (vLLM)", "Kwon et al., 2023", "https://arxiv.org/abs/2309.06180", "Why vLLM serves so many requests per GPU."),
      src("flashattention-paper", "paper", "free", "FlashAttention: Fast and Memory-Efficient Exact Attention", "Dao et al., 2022", "https://arxiv.org/abs/2205.14135", "IO-aware attention — in nearly every modern stack."),
      src("speculative-decoding-paper", "paper", "free", "Fast Inference from Transformers via Speculative Decoding", "Leviathan, Kalman & Matias, 2022", "https://arxiv.org/abs/2211.17192", "Faster generation with identical output."),
      ref("vllm-production-llm-serving"),
      src("llama-cpp", "repo", "free", "llama.cpp", "ggml-org", "https://github.com/ggml-org/llama.cpp", "Run quantised LLMs on CPUs and laptops; the engine behind many local tools."),
      ref("ollama-local-llms"),
    ],
    weeks: [26],
  },
  {
    id: "fine-tuning",
    part: "llms",
    title: "Fine-tuning & adapting models",
    summary:
      "Fine-tuning continues training a pretrained model on your own examples to change its behaviour, style or format. Parameter-efficient methods like LoRA train a tiny fraction of the weights, so you can do it on one GPU. Try prompting and RAG first: fine-tuning teaches behaviour well but is a poor way to add facts.",
    concepts: [
      { term: "Full fine-tuning", def: "Updating all weights. Best quality, but needs a lot of memory and risks forgetting." },
      { term: "PEFT", def: "Parameter-efficient fine-tuning: train a small set of extra parameters, freeze the rest." },
      { term: "LoRA", def: "Adds small low-rank matrices next to the frozen weights and trains only those." },
      { term: "QLoRA", def: "LoRA on top of a 4-bit quantised base model — fine-tune large models on a single GPU." },
      { term: "Catastrophic forgetting", def: "Losing general skills while specialising on narrow data." },
      { term: "Distillation", def: "Training a small model to imitate a larger one's outputs." },
      { term: "Fine-tune vs. RAG", def: "Fine-tune for behaviour, format and style; retrieve for knowledge that changes or must be cited." },
    ],
    sources: [
      src("hf-llm-course-fine-tuning", "course", "free", "LLM Course — Fine-tuning a pretrained model (ch. 3)", "Hugging Face", "https://huggingface.co/learn/llm-course/chapter3/1", "The Trainer API, datasets and evaluation, step by step."),
      src("hf-peft-docs", "docs", "free", "PEFT — Parameter-Efficient Fine-Tuning", "Hugging Face", "https://huggingface.co/docs/peft/index", "LoRA and friends in a few lines of code."),
      ref("unsloth-docs"),
      src("raschka-lora-tips", "post", "free", "Practical Tips for Finetuning LLMs Using LoRA", "Sebastian Raschka", "https://magazine.sebastianraschka.com/p/practical-tips-for-finetuning-llms", "Lessons from hundreds of LoRA experiments."),
      src("lora-paper", "paper", "free", "LoRA: Low-Rank Adaptation of Large Language Models", "Hu et al., 2021", "https://arxiv.org/abs/2106.09685", "The method behind most practical fine-tuning."),
      src("qlora-paper", "paper", "free", "QLoRA: Efficient Finetuning of Quantized LLMs", "Dettmers et al., 2023", "https://arxiv.org/abs/2305.14314", "Fine-tune a 65B model on one 48 GB GPU."),
      src("axolotl", "repo", "free", "Axolotl", "axolotl-ai-cloud", "https://github.com/axolotl-ai-cloud/axolotl", "Config-driven fine-tuning for many model families."),
      ref("hf-trl-docs"),
    ],
    weeks: [26],
  },

  // ── Building AI applications ───────────────────────────────────────────────
  {
    id: "embeddings-search",
    part: "apps",
    title: "Embeddings & vector search",
    summary:
      "An embedding model turns text (or images) into a vector so that similar meanings are close together. Store vectors in an index and you can find the nearest ones fast — semantic search, the retrieval half of RAG, recommendations, deduplication and clustering. Keyword search (BM25) still wins on exact terms, so combine them.",
    concepts: [
      { term: "Sentence embedding", def: "One vector for a whole sentence or passage, from a model trained so related texts are close." },
      { term: "Cosine similarity", def: "The angle between two vectors — the usual closeness measure for embeddings." },
      { term: "Bi-encoder vs. cross-encoder", def: "Embed query and document separately (fast, for search) vs. score them together (accurate, for re-ranking)." },
      { term: "Approximate nearest neighbour (ANN)", def: "Index structures that find near-best matches without comparing against everything." },
      { term: "HNSW", def: "A graph-based ANN index; the default in most vector databases." },
      { term: "BM25", def: "Classic keyword ranking by term frequency and rarity; strong for names, codes and exact phrases." },
      { term: "Hybrid search", def: "Combining keyword and vector results, e.g. with reciprocal rank fusion." },
    ],
    sources: [
      src("simon-willison-embeddings", "post", "free", "Embeddings: What they are and why they matter", "Simon Willison", "https://simonwillison.net/2023/Oct/23/embeddings/", "The practical intro, with real uses."),
      src("vicki-boykis-what-are-embeddings", "book", "free", "What are embeddings", "Vicki Boykis — free", "https://vickiboykis.com/what_are_embeddings/", "From one-hot vectors to transformers: the history and maths in one place."),
      src("sentence-transformers-docs", "docs", "free", "Sentence Transformers", "SBERT.net", "https://sbert.net/", "The library for embedding and re-ranking models, and how to fine-tune them."),
      src("mteb-leaderboard", "tool", "free", "MTEB leaderboard", "Hugging Face", "https://huggingface.co/spaces/mteb/leaderboard", "Compare embedding models by task and language before you choose."),
      src("pinecone-hnsw", "post", "free", "Hierarchical Navigable Small Worlds (HNSW)", "Pinecone", "https://www.pinecone.io/learn/series/faiss/hnsw/", "How the most common vector index works."),
      src("faiss", "repo", "free", "FAISS", "Meta AI", "https://github.com/facebookresearch/faiss", "The reference library for similarity search."),
      src("okapi-bm25", "docs", "free", "Okapi BM25", "Wikipedia", "https://en.wikipedia.org/wiki/Okapi_BM25", "The formula behind keyword search."),
      ref("pgvector-embeddings-in-postgres"),
      ref("qdrant-articles-hybrid-search-filtering"),
    ],
    weeks: [18, 19],
  },
  {
    id: "rag",
    part: "apps",
    title: "Retrieval-augmented generation (RAG)",
    summary:
      "RAG answers a question by first retrieving relevant passages from your own documents and putting them in the prompt, so the LLM answers from current, private, citable sources instead of memory. Most of the quality lives in retrieval: how you parse, chunk, index, search and re-rank.",
    concepts: [
      { term: "Chunking", def: "Splitting documents into passages small enough to retrieve precisely but big enough to make sense." },
      { term: "Retriever", def: "Finds candidate chunks for a query (vector, keyword or hybrid search)." },
      { term: "Re-ranker", def: "A slower, more accurate model that re-orders the top candidates." },
      { term: "Query rewriting", def: "Rephrasing or expanding the user's question (or generating a hypothetical answer) before searching." },
      { term: "Grounding / citations", def: "Instructing the model to answer only from the retrieved text and cite it." },
      { term: "Contextual retrieval", def: "Prefixing each chunk with a short summary of where it sits in the document before indexing." },
      { term: "Retrieval metrics", def: "Recall@k, MRR, nDCG — did the right chunks come back, and how high?" },
    ],
    sources: [
      ref("rag-from-scratch-full-series"),
      ref("rag-from-scratch-code"),
      src("rag-paper", "paper", "free", "Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks", "Lewis et al., 2020", "https://arxiv.org/abs/2005.11401", "The paper that named RAG."),
      src("anthropic-contextual-retrieval", "post", "free", "Introducing Contextual Retrieval", "Anthropic", "https://www.anthropic.com/news/contextual-retrieval", "Chunk context + hybrid search + re-ranking, with measured gains."),
      ref("patterns-for-building-llm-systems-for-product"),
      src("jxnl-systematically-improving-rag", "post", "free", "Systematically Improving Your RAG", "Jason Liu", "https://jxnl.co/writing/2024/05/22/systematically-improving-your-rag/", "A data-driven loop for finding and fixing retrieval failures."),
      src("lost-in-the-middle-paper", "paper", "free", "Lost in the Middle: How Language Models Use Long Contexts", "Liu et al., 2023", "https://arxiv.org/abs/2307.03172", "Why the order of retrieved chunks matters."),
      src("rag-survey-paper", "paper", "free", "Retrieval-Augmented Generation for Large Language Models: A Survey", "Gao et al., 2023", "https://arxiv.org/abs/2312.10997", "Map of naive, advanced and modular RAG techniques."),
      ref("llm-zoomcamp"),
      ref("llamaindex-retrieval-modules"),
    ],
    weeks: [18, 19, 22],
  },
  {
    id: "ocr-document-ai",
    part: "apps",
    title: "OCR & document AI",
    summary:
      "Real-world knowledge lives in PDFs, scans, invoices and forms. Document AI turns them into clean text and structure: OCR reads characters from images, layout analysis finds headings, tables and reading order, and extraction pulls out fields. Modern vision-language models can do all three — but classic pipelines are cheaper and easier to check.",
    concepts: [
      { term: "OCR", def: "Optical character recognition: detecting text regions in an image and reading their characters." },
      { term: "Text detection vs. recognition", def: "Finding where text is (boxes) vs. reading what it says." },
      { term: "Digital vs. scanned PDF", def: "Digital PDFs already contain text you can extract directly; scans are images that need OCR." },
      { term: "Layout analysis", def: "Identifying blocks — titles, paragraphs, tables, figures — and the correct reading order." },
      { term: "Table extraction", def: "Recovering rows and columns, often the hardest part of document parsing." },
      { term: "Key-value / form extraction", def: "Pulling specific fields (invoice number, total, date) into structured data." },
      { term: "OCR-free / VLM parsing", def: "Models that read the page image directly and output text or Markdown (Donut, Nougat, olmOCR)." },
      { term: "CER / WER", def: "Character / word error rate — the standard OCR accuracy metrics." },
    ],
    sources: [
      src("tesseract-docs", "docs", "free", "Tesseract OCR documentation", "tesseract-ocr", "https://tesseract-ocr.github.io/tessdoc/", "The classic open-source OCR engine: install, languages, improving quality."),
      src("paddleocr", "repo", "free", "PaddleOCR", "PaddlePaddle", "https://github.com/PaddlePaddle/PaddleOCR", "Accurate multilingual OCR plus layout and table recognition."),
      src("doctr", "repo", "free", "docTR", "Mindee", "https://github.com/mindee/doctr", "Deep-learning OCR (detection + recognition) in PyTorch, easy to fine-tune."),
      ref("docling"),
      src("marker-pdf", "repo", "free", "Marker", "datalab-to", "https://github.com/datalab-to/marker", "Fast PDF → Markdown conversion with OCR, tables and equations."),
      src("unstructured", "repo", "free", "Unstructured", "Unstructured-IO", "https://github.com/Unstructured-IO/unstructured", "Partition many document types into elements ready for chunking."),
      src("olmocr", "repo", "free", "olmOCR", "Allen Institute for AI", "https://github.com/allenai/olmocr", "Open VLM-based PDF-to-text toolkit for large document collections."),
      src("pymupdf-docs", "docs", "free", "PyMuPDF documentation", "Artifex", "https://pymupdf.readthedocs.io/", "Fast text, image and table extraction from digital PDFs — try this before OCR."),
      src("hf-document-ai", "post", "free", "Accelerating Document AI", "Hugging Face", "https://huggingface.co/blog/document-ai", "Overview of OCR, layout models, document VQA and how to pick an approach."),
      src("trocr-paper", "paper", "free", "TrOCR: Transformer-based Optical Character Recognition", "Li et al., 2021", "https://arxiv.org/abs/2109.10282", "Text recognition with a vision encoder + text decoder."),
      src("layoutlmv3-paper", "paper", "free", "LayoutLMv3: Pre-training for Document AI", "Huang et al., 2022", "https://arxiv.org/abs/2204.08387", "Text, layout and image together for document understanding."),
      src("donut-paper", "paper", "free", "OCR-free Document Understanding Transformer (Donut)", "Kim et al., 2021", "https://arxiv.org/abs/2111.15664", "Reads documents end-to-end with no OCR step."),
      src("nougat-paper", "paper", "free", "Nougat: Neural Optical Understanding for Academic Documents", "Blecher et al., 2023", "https://arxiv.org/abs/2308.13418", "Scientific PDFs straight to Markdown with equations."),
    ],
    weeks: [19, 22],
  },
  {
    id: "multimodal",
    part: "apps",
    title: "Multimodal models: vision, speech & generation",
    summary:
      "Modern models handle more than text. Vision transformers cut images into patches treated like tokens; CLIP learns a shared space for images and text; vision-language models connect an image encoder to an LLM so you can ask questions about pictures and documents. Speech models like Whisper transcribe audio, and diffusion models generate images.",
    concepts: [
      { term: "Vision Transformer (ViT)", def: "Splits an image into patches, embeds each like a token and runs a transformer." },
      { term: "Contrastive learning (CLIP)", def: "Trains image and text encoders so matching pairs end up close in one embedding space." },
      { term: "Vision-language model (VLM)", def: "An LLM with an image encoder attached, able to answer questions about images." },
      { term: "Speech-to-text (ASR)", def: "Transcribing audio; Whisper is the widely used open model." },
      { term: "Diffusion model", def: "Generates images by learning to remove noise step by step." },
    ],
    sources: [
      src("hf-vlms-explained", "post", "free", "Vision Language Models Explained", "Hugging Face", "https://huggingface.co/blog/vlms", "How VLMs are built, which ones exist and how to use them."),
      src("chip-huyen-multimodal", "post", "free", "Multimodality and Large Multimodal Models (LMMs)", "Chip Huyen", "https://huyenchip.com/2023/10/10/multimodal.html", "Clear overview from CLIP to Flamingo-style models."),
      src("vit-paper", "paper", "free", "An Image is Worth 16x16 Words: Transformers for Image Recognition at Scale (ViT)", "Dosovitskiy et al., 2020", "https://arxiv.org/abs/2010.11929", "Transformers for images."),
      src("clip-paper", "paper", "free", "Learning Transferable Visual Models From Natural Language Supervision (CLIP)", "Radford et al., 2021", "https://arxiv.org/abs/2103.00020", "Joint image–text embeddings; zero-shot classification."),
      src("llava-paper", "paper", "free", "Visual Instruction Tuning (LLaVA)", "Liu et al., 2023", "https://arxiv.org/abs/2304.08485", "A simple, influential recipe for open VLMs."),
      src("whisper-paper", "paper", "free", "Robust Speech Recognition via Large-Scale Weak Supervision (Whisper)", "Radford et al., 2022", "https://arxiv.org/abs/2212.04356", "The open speech-recognition model behind many transcription tools."),
      src("lilian-weng-diffusion", "post", "free", "What are Diffusion Models?", "Lilian Weng", "https://lilianweng.github.io/posts/2021-07-11-diffusion-models/", "The maths of diffusion, carefully explained."),
      src("hf-diffusion-course", "course", "free", "Diffusion Models Course", "Hugging Face", "https://github.com/huggingface/diffusion-models-class", "Hands-on course with the diffusers library."),
    ],
  },
  {
    id: "agents",
    part: "apps",
    title: "Agents & tool use",
    summary:
      "An agent is an LLM running in a loop: it decides which tool to call, sees the result, and continues until the task is done. Agents are powerful but compound errors and cost; start with simple, predictable workflows and add autonomy only where it pays off.",
    concepts: [
      { term: "Workflow vs. agent", def: "Fixed code paths that call an LLM vs. the LLM choosing its own next step." },
      { term: "ReAct", def: "Interleaving reasoning (thoughts) with actions (tool calls) and observations." },
      { term: "Tools", def: "Functions the model can call — search, code execution, databases, APIs." },
      { term: "MCP", def: "Model Context Protocol: a standard way to expose tools and data sources to any LLM app." },
      { term: "Memory", def: "What the agent carries between steps or sessions: conversation, notes, retrieved facts." },
      { term: "Human in the loop", def: "Pausing for approval before risky or irreversible actions." },
    ],
    sources: [
      ref("building-effective-agents"),
      src("anthropic-writing-tools-for-agents", "post", "free", "Writing effective tools for agents — with agents", "Anthropic", "https://www.anthropic.com/engineering/writing-tools-for-agents", "Tool design is where agent quality is won or lost."),
      ref("llm-powered-autonomous-agents"),
      ref("12-factor-agents"),
      ref("model-context-protocol"),
      ref("agents-course"),
      src("react-paper", "paper", "free", "ReAct: Synergizing Reasoning and Acting in Language Models", "Yao et al., 2022", "https://arxiv.org/abs/2210.03629", "The reason-act-observe loop most agents use."),
      src("toolformer-paper", "paper", "free", "Toolformer: Language Models Can Teach Themselves to Use Tools", "Schick et al., 2023", "https://arxiv.org/abs/2302.04761", "Early work on models learning when to call APIs."),
      src("pydantic-ai", "docs", "free", "Pydantic AI", "Pydantic", "https://ai.pydantic.dev/", "Type-safe Python agent framework with tools and structured outputs."),
      ref("langgraph-orchestration-docs"),
      src("swe-bench", "tool", "free", "SWE-bench", "Princeton NLP", "https://www.swebench.com/", "The benchmark for coding agents on real GitHub issues."),
    ],
    weeks: [21, 22],
  },
  {
    id: "llm-evaluation",
    part: "apps",
    title: "Evaluating LLMs and LLM applications",
    summary:
      "Two different questions: how good is a model in general (benchmarks, leaderboards), and does my application work for my users (application evals). For the second, look at real outputs, write down failure modes, turn them into tests — code checks where possible, LLM judges validated against human labels where not — and run them on every change.",
    concepts: [
      { term: "Benchmark", def: "A fixed test set for comparing models, e.g. MMLU (knowledge) or SWE-bench (coding)." },
      { term: "Contamination", def: "Benchmark questions leaking into training data, inflating scores." },
      { term: "Error analysis", def: "Reading many real outputs and categorising what goes wrong — the first step of any eval." },
      { term: "Assertion / code-based eval", def: "Deterministic checks: valid JSON, contains citation, under length, SQL runs." },
      { term: "LLM-as-a-judge", def: "Using a model to grade outputs against a rubric; must be checked against human labels." },
      { term: "Pairwise comparison / Elo", def: "Judging which of two answers is better and aggregating into a ranking (LMArena)." },
      { term: "Regression suite", def: "Evals run in CI so a prompt or model change can't silently break things." },
    ],
    sources: [
      ref("your-ai-product-needs-evals"),
      ref("ai-evals-everything-you-need-to-know"),
      src("eugene-yan-llm-evaluators", "post", "free", "Evaluating the Effectiveness of LLM-Evaluators (aka LLM-as-Judge)", "Eugene Yan", "https://eugeneyan.com/writing/llm-evaluators/", "What the research says about when LLM judges can be trusted."),
      src("hf-evaluation-guidebook", "repo", "free", "The LLM Evaluation Guidebook", "Hugging Face", "https://github.com/huggingface/evaluation-guidebook", "Practical guide to benchmarks, judges and human evaluation."),
      src("llm-as-judge-paper", "paper", "free", "Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena", "Zheng et al., 2023", "https://arxiv.org/abs/2306.05685", "Biases of LLM judges and how well they agree with humans."),
      src("who-validates-the-validators", "paper", "free", "Who Validates the Validators? Aligning LLM-Assisted Evaluation with Human Preferences", "Shankar et al., 2024", "https://arxiv.org/abs/2404.12272", "Why eval criteria evolve as you grade."),
      src("lm-evaluation-harness", "repo", "free", "lm-evaluation-harness", "EleutherAI", "https://github.com/EleutherAI/lm-evaluation-harness", "The standard tool for running academic benchmarks."),
      src("inspect-ai", "docs", "free", "Inspect", "UK AI Security Institute", "https://inspect.aisi.org.uk/", "Open framework for writing model and agent evals."),
      src("helm", "tool", "free", "HELM — Holistic Evaluation of Language Models", "Stanford CRFM", "https://crfm.stanford.edu/helm/", "Transparent, multi-metric model comparisons."),
      src("lmarena", "tool", "free", "LMArena", "lmarena.ai", "https://lmarena.ai/", "Crowd-sourced head-to-head model rankings."),
      src("mmlu-paper", "paper", "free", "Measuring Massive Multitask Language Understanding (MMLU)", "Hendrycks et al., 2020", "https://arxiv.org/abs/2009.03300", "The most cited knowledge benchmark — and its limits."),
      ref("ragas-rag-evaluation"),
      ref("promptfoo-prompt-rag-test-runner"),
    ],
    weeks: [20, 22, 29],
  },

  // ── Production & responsibility ────────────────────────────────────────────
  {
    id: "mlops",
    part: "production",
    title: "MLOps: shipping and maintaining models",
    summary:
      "A model in a notebook is not a product. MLOps covers versioning data and models, reproducible training, deployment, monitoring for drift, and retraining. The model is usually the smallest part of a real ML system.",
    concepts: [
      { term: "Experiment tracking", def: "Recording parameters, metrics and artefacts of every run so results are reproducible." },
      { term: "Model registry", def: "A versioned catalogue of trained models and which one is in production." },
      { term: "Batch vs. online serving", def: "Scoring on a schedule vs. answering requests in real time." },
      { term: "Data / concept drift", def: "Inputs change, or the relationship between inputs and the answer changes, so accuracy decays." },
      { term: "Training–serving skew", def: "Features computed differently in training and production." },
      { term: "Feature store", def: "Shared, consistent feature computation for training and serving." },
    ],
    sources: [
      src("designing-ml-systems", "book", "paid", "Designing Machine Learning Systems", "Chip Huyen (O'Reilly)", "https://www.oreilly.com/library/view/designing-machine-learning/9781098107956/", "The best book on ML in production. Reference, not required."),
      ref("made-with-ml-design-serve-lessons"),
      ref("mlops-zoomcamp"),
      src("hidden-technical-debt-ml", "paper", "free", "Hidden Technical Debt in Machine Learning Systems", "Sculley et al. (Google), 2015", "https://papers.nips.cc/paper/2015/hash/86df7dcfd896fcaf2674f757a2463eba-Abstract.html", "Why the model is the smallest box in an ML system."),
      ref("mlflow-quickstart-tracking"),
      ref("evidently-drift-quality-reports"),
      src("google-mlops-continuous-delivery", "docs", "free", "MLOps: Continuous delivery and automation pipelines in ML", "Google Cloud", "https://cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning", "The MLOps maturity levels, with architecture diagrams."),
    ],
    weeks: [13, 14, 25, 27],
  },
  {
    id: "llmops",
    part: "production",
    title: "LLM systems in production",
    summary:
      "LLM apps add their own operational problems: non-deterministic outputs, latency, per-token cost, prompt versioning, provider outages and new failure modes. Trace every call, cache what you can, route between models, put guardrails on inputs and outputs, and feed production traces back into your evals.",
    concepts: [
      { term: "Tracing / observability", def: "Logging every LLM and tool call with inputs, outputs, latency and cost." },
      { term: "Prompt versioning", def: "Treating prompts as code: versioned, reviewed and evaluated before release." },
      { term: "Caching", def: "Re-using results or provider-side prompt caches for repeated prefixes to cut cost and latency." },
      { term: "Model routing / fallback", def: "Sending easy requests to cheap models and failing over when a provider errors." },
      { term: "Guardrails", def: "Checks on inputs and outputs: PII, toxicity, schema, policy, prompt injection." },
      { term: "Streaming", def: "Sending tokens as they are generated so users see progress immediately." },
    ],
    sources: [
      src("applied-llms", "post", "free", "What We've Learned From A Year of Building with LLMs", "Yan, Bischof, Frye, Husain, Liu & Shankar", "https://applied-llms.org/", "Tactical, operational and strategic lessons from practitioners."),
      src("chip-huyen-genai-platform", "post", "free", "Building A Generative AI Platform", "Chip Huyen", "https://huyenchip.com/2024/07/25/genai-platform.html", "The full architecture: context, guardrails, routing, caching, observability."),
      ref("ai-engineering-2025"),
      src("langfuse-docs", "docs", "free", "Langfuse — LLM observability", "Langfuse (open source)", "https://langfuse.com/docs", "Tracing, prompt management and evals; self-hostable."),
      src("arize-phoenix", "repo", "free", "Phoenix", "Arize AI", "https://github.com/Arize-ai/phoenix", "Open-source tracing and evaluation for LLM apps."),
      src("otel-genai-semconv", "docs", "free", "Semantic conventions for generative AI", "OpenTelemetry", "https://opentelemetry.io/docs/specs/semconv/gen-ai/", "The emerging standard for LLM telemetry."),
      src("litellm", "repo", "free", "LiteLLM", "BerriAI", "https://github.com/BerriAI/litellm", "One API for 100+ model providers, with routing, fallbacks and cost tracking."),
      src("claude-prompt-caching", "docs", "free", "Prompt caching", "Anthropic docs", "https://docs.claude.com/en/docs/build-with-claude/prompt-caching", "How provider-side caching cuts cost and latency for long prompts."),
      src("fsdl-llm-bootcamp", "course", "free", "LLM Bootcamp", "Full Stack Deep Learning", "https://fullstackdeeplearning.com/llm-bootcamp/", "Lectures on building LLM products end to end."),
    ],
    weeks: [20, 26, 27],
  },
  {
    id: "security-safety",
    part: "production",
    title: "Security, safety & hallucinations",
    summary:
      "LLMs follow instructions from anywhere in their context — including attackers' text inside documents, web pages or emails. That makes prompt injection the defining security problem of LLM apps, especially agents with tools. Add hallucinations, data leakage and over-trust, and you need defence in depth, least privilege and human review for consequential actions.",
    concepts: [
      { term: "Prompt injection", def: "Untrusted text that hijacks the model's instructions; direct (from the user) or indirect (from retrieved content)." },
      { term: "Jailbreak", def: "Prompts crafted to get around a model's safety training." },
      { term: "Lethal trifecta", def: "Private data + untrusted content + a way to send data out: together, an agent can be tricked into exfiltration." },
      { term: "Hallucination", def: "Fluent, confident output that is false or unsupported by the sources." },
      { term: "Least privilege", def: "Give tools and agents only the permissions the task needs." },
      { term: "Red-teaming", def: "Deliberately attacking your own system to find failures before others do." },
    ],
    sources: [
      ref("owasp-llm-top-10"),
      src("simon-willison-prompt-injection", "post", "free", "Prompt injection — series", "Simon Willison", "https://simonwillison.net/series/prompt-injection/", "The definitive running commentary on prompt injection since he named it."),
      src("lilian-weng-adversarial-attacks", "post", "free", "Adversarial Attacks on LLMs", "Lilian Weng", "https://lilianweng.github.io/posts/2023-10-25-adv-attack-llm/", "Survey of jailbreak and attack techniques."),
      src("lilian-weng-hallucination", "post", "free", "Extrinsic Hallucinations in LLMs", "Lilian Weng", "https://lilianweng.github.io/posts/2024-07-07-hallucination/", "Causes, detection and mitigation of hallucinations."),
      src("garak", "repo", "free", "garak — LLM vulnerability scanner", "NVIDIA", "https://github.com/NVIDIA/garak", "Automated probing of models for injection, leakage and more."),
    ],
    weeks: [17, 21],
  },
  {
    id: "responsible-ai",
    part: "production",
    title: "Responsible AI, fairness & regulation",
    summary:
      "Models learn the biases in their data and can harm people at scale. Responsible AI means measuring performance across groups, documenting data and models, being transparent with users, and knowing the rules — such as the EU AI Act — that apply to what you build.",
    concepts: [
      { term: "Bias / fairness metrics", def: "Comparing error rates and outcomes across groups (e.g. equal opportunity, demographic parity)." },
      { term: "Model card", def: "Short document of what a model is for, how it was evaluated and where it fails." },
      { term: "Datasheet for datasets", def: "Documentation of how data was collected, what it contains and its limits." },
      { term: "Explainability", def: "Methods like SHAP that show which inputs drove a prediction." },
      { term: "Risk-based regulation", def: "Rules that scale obligations with risk — the approach of the EU AI Act." },
    ],
    sources: [
      src("mlcc-fairness", "course", "free", "Fairness module", "Google ML Crash Course", "https://developers.google.com/machine-learning/crash-course/fairness", "Types of bias and how to measure and mitigate them."),
      src("fairml-book", "book", "free", "Fairness and Machine Learning", "Barocas, Hardt & Narayanan — free online", "https://fairmlbook.org/", "The textbook on fairness, with its limits and trade-offs."),
      src("model-cards-paper", "paper", "free", "Model Cards for Model Reporting", "Mitchell et al., 2018", "https://arxiv.org/abs/1810.03993", "The documentation standard now used on Hugging Face."),
      src("datasheets-for-datasets-paper", "paper", "free", "Datasheets for Datasets", "Gebru et al., 2018", "https://arxiv.org/abs/1803.09010", "Documenting where data comes from and its limits."),
      src("nist-ai-rmf", "docs", "free", "AI Risk Management Framework", "NIST", "https://www.nist.gov/itl/ai-risk-management-framework", "A practical framework for identifying and managing AI risks."),
      src("eu-ai-act-explorer", "docs", "free", "EU AI Act — explorer and summaries", "Future of Life Institute", "https://artificialintelligenceact.eu/", "Navigable text of the Act with plain-language summaries."),
      ref("shap-explainers"),
    ],
    weeks: [11, 25],
  },

  // ── Beyond the core ────────────────────────────────────────────────────────
  {
    id: "reinforcement-learning",
    part: "beyond",
    title: "Reinforcement learning",
    summary:
      "In reinforcement learning an agent learns by acting in an environment and receiving rewards, rather than from labelled answers. It powers game-playing systems and robotics — and, through RLHF and RL on verifiable rewards, it's now central to how LLMs are post-trained.",
    concepts: [
      { term: "Agent, environment, reward", def: "The learner, the world it acts in, and the signal saying how well it did." },
      { term: "Policy", def: "The agent's rule for choosing actions given what it observes." },
      { term: "Value function", def: "Expected future reward from a state (or state-action)." },
      { term: "Exploration vs. exploitation", def: "Trying new actions to learn vs. using what already works." },
      { term: "Policy gradient / PPO", def: "Methods that directly adjust the policy toward higher reward; PPO is used in RLHF." },
    ],
    sources: [
      src("hf-deep-rl-course", "course", "free", "Deep Reinforcement Learning Course", "Hugging Face", "https://huggingface.co/learn/deep-rl-course/unit0/introduction", "Hands-on course from Q-learning to PPO."),
      src("spinning-up-in-deep-rl", "docs", "free", "Spinning Up in Deep RL", "OpenAI", "https://spinningup.openai.com/", "Concise introduction to the key ideas and algorithms."),
      src("sutton-barto-rl-book", "book", "free", "Reinforcement Learning: An Introduction (2nd ed.)", "Sutton & Barto — free PDF", "http://incompleteideas.net/book/the-book-2nd.html", "The standard textbook."),
    ],
  },
  {
    id: "time-series-recsys",
    part: "beyond",
    title: "Forecasting & recommender systems",
    summary:
      "Two of the most common ML problems in industry that fit neither plain classification nor LLMs. Forecasting predicts future values from past patterns (demand, traffic, revenue) and needs time-aware validation. Recommenders rank items for each user from behaviour data and embeddings.",
    concepts: [
      { term: "Trend / seasonality", def: "Long-run direction and repeating cycles in a time series." },
      { term: "Backtesting", def: "Validating a forecast by training on the past and testing on the period that follows." },
      { term: "Collaborative filtering", def: "Recommending what similar users liked." },
      { term: "Two-tower / retrieval + ranking", def: "Fast candidate retrieval with embeddings, then a heavier model to rank." },
      { term: "Cold start", def: "Recommending for new users or items with no history." },
    ],
    sources: [
      src("forecasting-principles-practice", "book", "free", "Forecasting: Principles and Practice (3rd ed.)", "Hyndman & Athanasopoulos — free online", "https://otexts.com/fpp3/", "The standard, practical forecasting textbook."),
      src("google-recsys-course", "course", "free", "Recommendation Systems", "Google for Developers", "https://developers.google.com/machine-learning/recommendation", "Candidate generation, scoring and re-ranking, with embeddings."),
      src("eugene-yan-recsys-design", "post", "free", "System Design for Recommendations and Search", "Eugene Yan", "https://eugeneyan.com/writing/system-design-for-discovery/", "How real recommendation and search systems are architected."),
    ],
  },
  {
    id: "staying-current",
    part: "beyond",
    title: "Staying current & reading papers",
    summary:
      "The field moves weekly. Pick a few high-signal sources, skim daily papers, and read seminal papers properly: abstract and figures first, then the method, then reproduce one result. Building small things with new models teaches more than reading about them.",
    concepts: [
      { term: "arXiv", def: "Where nearly all ML papers appear first, before (or instead of) peer review." },
      { term: "Three-pass reading", def: "Skim for the gist, read for the argument, then re-derive or reproduce." },
      { term: "Model card / tech report", def: "The documentation released with a model — read these for new releases." },
    ],
    sources: [
      src("hf-daily-papers", "tool", "free", "Daily Papers", "Hugging Face", "https://huggingface.co/papers", "Community-curated new papers every day."),
      src("ahead-of-ai", "post", "free", "Ahead of AI", "Sebastian Raschka", "https://magazine.sebastianraschka.com/", "Deep, readable research summaries and LLM architecture explainers."),
      src("interconnects", "post", "free", "Interconnects", "Nathan Lambert", "https://www.interconnects.ai/", "Open models, post-training and the state of the industry."),
      src("lilian-weng-blog", "post", "free", "Lil'Log", "Lilian Weng", "https://lilianweng.github.io/", "Long-form, rigorous surveys of major topics."),
      src("distill-pub", "post", "free", "Distill", "distill.pub (archive)", "https://distill.pub/", "Archive of beautifully interactive ML explanations."),
      src("how-to-read-a-paper", "paper", "free", "How to Read a Paper", "S. Keshav", "https://web.stanford.edu/class/ee384m/Handouts/HowtoReadPaper.pdf", "The three-pass method, in two pages."),
      ref("simon-willison-s-blog"),
      ref("latent-space-the-ai-engineer-publication"),
      ref("the-batch"),
    ],
    weeks: [30],
  },
];

/** Every distinct resource in the guide. */
export const GUIDE_RESOURCES: Resource[] = [
  ...new Map(GUIDE.flatMap((t) => t.sources).map((x) => [x.id, x])).values(),
];

// Fail fast on an id clash: two different links sharing one id would share a tick.
{
  const all = new Map<string, Resource>();
  for (const x of [...WEEKS.flatMap((w) => w.resources), ...GUIDE.flatMap((t) => t.sources)]) {
    const prev = all.get(x.id);
    if (prev && prev !== x) throw new Error(`Resource id "${x.id}" is used for two different resources`);
    all.set(x.id, x);
  }
}

/** Every distinct resource in the app: the weekly plan plus the guide. */
export const ALL_RESOURCES: Resource[] = [
  ...new Map(
    [...WEEKS.flatMap((w) => w.resources), ...GUIDE_RESOURCES].map((x) => [x.id, x]),
  ).values(),
];
