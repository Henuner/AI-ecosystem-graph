from backend.aieco.expand import data_mentions


def test_multiline_and_conflicting_mentions():
    lines = ['[Data](https://huggingface.co/datasets/org/LongSet)', 'Introduction',
             'We utilized the training set from LongSet.', '',
             'We trained on and evaluated on https://huggingface.co/datasets/org/Other']
    rows = list(data_mentions(lines, ['']*len(lines)))
    assert rows[0][:5] == ('org/LongSet', 'train', 0, 2, True)
    assert not rows[1][4]
