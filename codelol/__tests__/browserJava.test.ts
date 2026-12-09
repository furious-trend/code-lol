import { describe, it, expect } from 'vitest';
import { executeBrowserJava } from '@/lib/browserJava';

describe('executeBrowserJava (in-browser Java runner)', () => {
  it('runs Main.main with System.out.println in-browser', async () => {
    const res = await executeBrowserJava(
      'public class Main { public static void main(String[] args) { System.out.println("Hello Java!"); } }'
    );
    expect(res.error).toBeUndefined();
    expect(res.output).toBe('Hello Java!');
  });

  it('runs multi-class problem harness (UserMain + Main) in-browser', async () => {
    const code = `
class UserMain {
  public static int addNumbers(int a, int b) {
    return a + b;
  }
}
public class Main {
  public static void main(String[] args) {
    System.out.println(UserMain.addNumbers(2, 3));
  }
}`;
    const res = await executeBrowserJava(code);
    expect(res.error).toBeUndefined();
    expect(res.output).toBe('5');
  });
});
