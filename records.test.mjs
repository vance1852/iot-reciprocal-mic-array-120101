import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';

test("回音候选、屏移动与节点重启在同一批声脉冲中出现。", async () => {
  const source = new URL('./fixtures/records.json', import.meta.url);
  const records = JSON.parse(await readFile(source, 'utf8'));
  assert.equal(records.events[1].peaks.length,2);
  assert.notEqual(records.events[3].mark,records.events[7].mark);
  assert.notEqual(records.events[3].boot,records.events[8].boot);
  assert.equal(records.events[5].code,records.events[3].code);
});
