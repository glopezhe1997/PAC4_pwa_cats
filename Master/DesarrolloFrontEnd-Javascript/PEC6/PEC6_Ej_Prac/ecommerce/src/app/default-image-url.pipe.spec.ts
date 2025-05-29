import { DefaultImageUrlPipe } from './default-image-url.pipe';

describe('DefaultImageUrlPipe', () => {
  it('create an instance', () => {
    const pipe = new DefaultImageUrlPipe();
    expect(pipe).toBeTruthy();
  });
});
