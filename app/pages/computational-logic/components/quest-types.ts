export type Question =
  | {
      id: string;
      kind: "choice";
      topic: string;
      prompt: string;
      options: string[];
      answer: string;
      explanation: string;
      time: number;
    }
  | {
      id: string;
      kind: "truth";
      topic: string;
      prompt: string;
      given: string;
      formula: string;
      answer: "TRUE" | "FALSE";
      explanation: string;
      time: number;
    }
  | {
      id: string;
      kind: "order";
      topic: string;
      prompt: string;
      /** Urutan yang benar; ditampilkan teracak. */
      items: string[];
      explanation: string;
      time: number;
    };
