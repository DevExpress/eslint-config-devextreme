interface Page { click: (selector: string) => Promise<void> }
type Body = (page: Page) => Promise<void>;

declare const test: {
  (title: string, body: Body): void;
  only: (title: string, body: Body) => void;
};

class Model {
  name(): string {
    return 'model';
  }
}

function selectors() {
  return ['#first', '#second'].map((selector) => selector.trim());
}

test('clicks every item', async (page) => {
  for (const selector of selectors()) {
    await page.click(selector);
  }
});

test.only('ignores a failed click', async (page) => {
  const selector: any = document.querySelector('a')!.id;

  try {
    await page.click(selector + new Model().name());
  } catch (error) {
    window.stop();
  }
});
