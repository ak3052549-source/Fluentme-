#!/usr/bin/env bash
# The content checks that must pass before a commit.
#
# Every test in tests/ used to run only when someone remembered to run it, and
# two of them were failing on a unit that had already shipped: a duplicate gloss
# and five Arabic examples that did not use the word they glossed. So the cheap
# ones run here, from scripts/precommit.sh, on every commit.
#
# pattern_pool_test used to be the build-heavy one that stayed out, at about 20s
# because it compiled the app to read the phrase list. It reads the data files
# directly now and costs 0.3s, so it is in - a check outside the gate is one
# nobody reads. The exam count sweep is in at twenty builds, because it is the
# check that catches a unit whose exam file drifts away from its level's shape,
# and that check sat outside the gate long enough for six units to ship the wrong
# mix.
set -u
cd "$(dirname "$0")/.." || exit 1

fail() { printf 'check_content: %s\n' "$1" >&2; exit 1; }

# The exam count sweep is sliced by unit range, not by flag: one process over 124
# units does not finish inside a shell call, and a check that cannot be run to a
# summary line is a check that gets skipped. Each slice prints its own summary
# naming the units it read, so eight slices cover the tree with nothing inferred
# from where a run stopped.
TESTS=(
    continue_target_test
    progress_record_test
    seed_absent_test
    merge_keeps_closures_test
    pass_mark_test
    exam_resit_test
    press_continue
    option_shape_test
    id_test
    card_headword_unique_test
    bank_test
    gloss_unique_test
    example_person_test
    optpos_test
    exercise_kind_test
    two_correct_test
    returning_test
    reading_test
    appendix_test
    num_test
    word_audio_test
    listen_clip_test
    review_pool_test
    unit_census_test
    unit_clip_count_test
    orphan_clip_test
    assemble_dialogue_test
    arrange_alt_test
    count_noun_test
    order_declared_test
    carry_partial_bank_test
    clip_orphan_test
    near_synonym_test
    synonym_pair_test
    exam_pool_test
    lesson_number_test
    order_float_test
    progress_count_test
    merge_noday_test
    two_tab_test
    unit_finish_test
    audio_inputs_test
    audio_key_spoken_test
    word_asr_exceptions_test
    card_context_test
    card_line_arabic_test
    shadda_test
    colloquial_test
    unit_levels_test
    speaker_gender_test
    addressee_visible_test
    markdown_markup_test
    exam_count_test@1-17
    exam_count_test@18-34
    exam_count_test@35-51
    exam_count_test@52-68
    exam_count_test@69-85
    exam_count_test@86-102
    exam_count_test@103-119
    exam_count_test@120-124
    exam_key_spread_test
    pattern_target_test
    pattern_discrimination_test
    listen_length_test
    listening_names_test
    term_consistency_test
    sense_comment_test
    sense_selfcontained_test
    grammar_shape_test
    grammar_rule_example_test
    word_item_fresh_test
    gloss_collision_test
    schema_shape_test
    arabic_subject_test
    arabic_time_expression_test
    arabic_numerals_test
    headword_in_dialogue_test
    dialogue_arabic_pairing_test
    times_rule_test
    possessive_rule_test
    ledger_integrity_test
    transcript_cache_test
    dialogue_cache_test
    allowance_report_test
    listen_index_test
    spine_accounting_test
    dialogue_parity_test
    dialogue_id_unique_test
    listen_quote_test
    exam_quote_test
    reason_matches_item_test
    c2u1_pilot_test
    c2u2_pilot_test
    c2u3_pilot_test
    c2u4_pilot_test
    c2u5_pilot_test
    c2u6_pilot_test
    c2u7_pilot_test
    c2u8_pilot_test
    c2u9_pilot_test
    c2u10_pilot_test
    c2u11_pilot_test
    c2u12_pilot_test
    c2u13_pilot_test
    c2u14_pilot_test
    c2u15_pilot_test
    c2u16_pilot_test
    c2u17_pilot_test
    c2u18_pilot_test
    c2u19_pilot_test
    c2u20_pilot_test
    c2u21_pilot_test
    c2u22_pilot_test
    c2u23_pilot_test
    c2u24_pilot_test
    b2u1_pilot_test
    placement_key_test
    placement_test
    role_label_test
    exam_shuffle_test
    audio_files_test
    audio_voice_test
    audio_provenance_test
    pattern_pool_test
    stress_gate_test
    b2u2_pilot_test
    b2u3_pilot_test
    b2u4_pilot_test
    b2u5_pilot_test
    b2u6_pilot_test
    b2u7_pilot_test
    b2u8_pilot_test
    b2u9_pilot_test
    b2u10_pilot_test
    b2u11_pilot_test
    b2u12_pilot_test
    b2u13_pilot_test
    b2u14_pilot_test
    b2u15_pilot_test
    b2u16_pilot_test
    b2u17_pilot_test
    b2u18_pilot_test
    b2u19_pilot_test
    b2u20_pilot_test
    b2u21_pilot_test
    b2u22_pilot_test
    b2u23_pilot_test
    b2u24_pilot_test
    b2u25_pilot_test
    b2u26_pilot_test
    b2u27_pilot_test
    b2u28_pilot_test
    b2u29_pilot_test
    b2u30_pilot_test
    b2u31_pilot_test
    b2u32_pilot_test
    b2u33_pilot_test
    b2u34_pilot_test
    b2u35_pilot_test
    b2u36_pilot_test
    b2u37_pilot_test
    b2u38_pilot_test
    b2u39_pilot_test
    b2u40_pilot_test
    example_shows_headword_test
    option_sets_test
    vocab_render_test
    resume_test
    credit_test
    verify_rules_test
    asr_exceptions_test
    placement_overlap_test
    ledger_test
    unit_identity_test
    unit_goal_language_test
    prefer_shadda_test
    arabic_carry_test
    spelling_ise_test
    month_case_test
    rule_example_test
    c1_sense_shape_test
    c1_gloss_crosslevel_test
    c1u1_pilot_test
    c1u2_pilot_test
    c1u3_pilot_test
    c1u4_pilot_test
    c1u5_pilot_test
    c1u6_pilot_test
    c1u7_pilot_test
    c1u8_pilot_test
    c1u9_pilot_test
    c1u10_pilot_test
    c1u11_pilot_test
    c1u12_pilot_test
    c1u13_pilot_test
    c1u14_pilot_test
    c1u15_pilot_test
    c1u16_pilot_test
    c1u17_pilot_test
    c1u18_pilot_test
    c1u19_pilot_test
    c1u20_pilot_test
    c1u21_pilot_test
    c1u22_pilot_test
    c1u23_pilot_test
    c1u24_pilot_test
    c1u25_pilot_test
    c1u26_pilot_test
    c1u27_pilot_test
    c1u28_pilot_test
    c1u29_pilot_test
    c1u30_pilot_test
    c1u31_pilot_test
    c1u32_pilot_test
    c1u33_pilot_test
    unit_blocks_test
    c1u34_pilot_test
    word_stem_blank_test
    exam_order_test
    dialogue_reuse_test
    card_dialogue_echo_test
    card_headword_unique_test
    arabic_address_test
    exercise_reuse_test
    field_language_test
    imperative_match_test
    exam_section_test
    exam_label_test
    plagiarism_test
    exam_reuse_test
    packet_exam_test
    tool_shape_test
    form_duplicate_test
    baseline_coverage_test
    glob_scope_test
    exam_wiring_test
    level_exam_test
    verb_gloss_test
    levelbar_test
    listen_retry_test
    locked_unit_test
    done_unit_test
    gapfill_pos_test
    generated_reuse_test
    reload_keeps_work_test
    retro_exam_test
    tsc_clean_test
    save_fail_test
    pron_note_test
    pron_arabic_test
    us_vowel_test
    c2_bands_test
    audio_ledger_test
    data_reader_test
    second_person_table_test
    grammar_exam_coverage_test
    lesson_counter_test
    order_card_test
    learner_text_id_test
    lesson_resume_test
    article_plural_test
    listen_evidence_test
    say_modal_test
    listen_place_test
    allowance_merge_test
    dialogue_split_test
    exam_option_tail_test
    review_card_test
    review_card_level_test
    row_handoff_test
    item_stem_test
    fix_item_test
    fix_prompt_test
    drill_options_test
    capitals_test
    choice_distractor_test
    used_to_test
    gloss_example_test
    say_person_test
    progress_label_test
    review_label_test
    lesson_duplicate_test
    instruments_test
    exam_stem_test
    boot_card_test
    dictionary_load_failure_test
    cast_note_voice_test
    level_rule_test
    boot_guard_test
    audio_gender_label_test
    paper_reload_proof
    phoneme_initial_schwa_test
    clip_key_fresh_test
    listen_pronoun_test
    listen_option_style_test
    option_session_salt_test
)

# The list is one array so that the count cannot drift from what actually runs.
# commit.sh asks for this count before it commits anything and refuses unless its
# RANGES cover every index: a gate that silently skips a test is worse than no gate,
# because it is believed. 28 December 2026, after RANGES ended at 220 while the list
# had reached 222 and a full commit would have reported green without the new test.
if [ "${1:-}" = "--count" ]; then
    printf '%s\n' "${#TESTS[@]}"
    exit 0
fi
# gate_half.sh takes its slice from this same array. It used to re-parse this file
# with its own little parser, which is one more thing that can drift from the list.
if [ "${1:-}" = "--list" ]; then
    printf '%s\n' "${TESTS[@]}"
    exit 0
fi

# One log directory per run, ten newest kept. See gate_half.sh: a single
# overwritten file per test is what made the 166-227 failure undiagnosable.
LOGDIR="/tmp/content-logs/$(date +%Y%m%d-%H%M%S)-$$-all"
mkdir -p "$LOGDIR" || exit 1
ls -1dt /tmp/content-logs/*/ 2>/dev/null | tail -n +41 | xargs -r rm -rf

# One gate run at a time. A killed shell call does not always kill the tests it
# started, so a second run can find the first still going - two runs over the same
# temp directories, which is the shape of the 166-227 failure that could not be
# reproduced afterwards. The lock waits rather than failing, so a leftover run is
# waited out instead of reported as a red gate.
exec 9>/tmp/gate-run.lock
flock -w 600 9 || { printf 'check_content: another gate run still holds /tmp/gate-run.lock\n' >&2; exit 1; }

for t in "${TESTS[@]}"; do
    # The exam count sweep is the one test here that compiles and builds: twenty
    # builds keep it inside the gate's budget, and the two-hundred-build sweep is
    # still one flag away when someone wants it.
    name="${t%@*}"; scope=""
    args=""
    if [ "$t" != "$name" ]; then scope="${t#*@}"; args="--runs 20 --units $scope"; fi
    # shellcheck disable=SC2086
    python3 "tests/$name.py" $args >"$LOGDIR/$t.log" 2>&1 || {
        tail -20 "$LOGDIR/$t.log" >&2
        printf 'log: %s\n' "$LOGDIR/$t.log" >&2
        fail "tests/$name.py ${scope:+--units $scope }failed"
    }
    printf 'check_content: %-20s ok\n' "$t"
done

printf 'check_content: all content checks passed\n'
