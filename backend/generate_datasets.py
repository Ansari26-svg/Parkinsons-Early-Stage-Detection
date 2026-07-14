import os
import csv
import json
import random
import math

def generate_multimodal_dataset(num_records=500):
    os.makedirs("datasets", exist_ok=True)
    csv_path = os.path.join("datasets", "parkinsons_multimodal_clinical_dataset.csv")
    json_path = os.path.join("datasets", "parkinsons_multimodal_clinical_dataset.json")
    
    records = []
    
    # 4 diagnostic cohorts: Healthy Control (40%), Prodromal PD (25%), Early-Stage PD (20%), Moderate PD (15%)
    cohorts = ["Healthy Control", "Prodromal PD", "Early-Stage PD", "Moderate PD"]
    weights = [0.40, 0.25, 0.20, 0.15]
    
    for i in range(1, num_records + 1):
        patient_id = f"TVE-PT-{1000 + i}"
        cohort = random.choices(cohorts, weights=weights)[0]
        
        # Demographics & Step 0 Screening
        if cohort == "Healthy Control":
            age = random.randint(40, 75)
            risk_score = random.randint(5, 25)
            health_score = 100 - risk_score + random.randint(-3, 3)
            status = "Normal / Physiological Baseline"
            levodopa_state = "NAIVE"
            
            # Step 1: Video AI
            blink_rate_bpm = random.randint(16, 28)
            hypomimia_grade = 0
            visual_tremor_power_db = round(random.uniform(10.0, 15.5), 1)
            tremor_grade = 0
            
            # Modality 1: Voice
            jitter_pct = round(random.uniform(0.2, 0.8), 2)
            shimmer_pct = round(random.uniform(0.8, 2.5), 2)
            hnr_db = round(random.uniform(22.0, 31.0), 1)
            
            # Modality 2: Spiral
            power_ratio_4_8hz = round(random.uniform(0.08, 0.25), 3)
            peak_freq_hz = round(random.uniform(1.5, 3.5), 1)
            rmse = round(random.uniform(12.0, 35.0), 1)
            velocity_variability = round(random.uniform(0.2, 0.9), 2)
            
            # Modality 3: Finger Tapping
            mean_cadence = round(random.uniform(4.0, 6.5), 2)
            cv_pct = round(random.uniform(4.0, 12.0), 1)
            fatigue_slope = round(random.uniform(-0.015, 0.005), 4)
            
            # Modality 4: Postural Steadiness
            rms_intensity = round(random.uniform(0.01, 0.05), 4)
            postural_peak_hz = round(random.uniform(1.0, 3.5), 1)
            band_power_ratio = round(random.uniform(0.05, 0.18), 3)
            
            # Modality 5: MDS Bayesian
            prior_odds = 0.0025 if age < 65 else 0.015
            total_lr = round(random.uniform(0.5, 3.5), 2)
            post_test_prob = round(min(99.9, (prior_odds * total_lr) * 100), 2)
            
        elif cohort == "Prodromal PD":
            age = random.randint(55, 82)
            risk_score = random.randint(35, 60)
            health_score = 100 - risk_score + random.randint(-3, 3)
            status = "Subthreshold Prodromal Risk"
            levodopa_state = "OFF"
            
            # Step 1: Video AI
            blink_rate_bpm = random.randint(12, 16)
            hypomimia_grade = 1
            visual_tremor_power_db = round(random.uniform(15.6, 21.0), 1)
            tremor_grade = 1
            
            # Modality 1: Voice
            jitter_pct = round(random.uniform(0.8, 1.4), 2)
            shimmer_pct = round(random.uniform(2.8, 4.5), 2)
            hnr_db = round(random.uniform(17.0, 22.0), 1)
            
            # Modality 2: Spiral
            power_ratio_4_8hz = round(random.uniform(0.26, 0.42), 3)
            peak_freq_hz = round(random.uniform(3.8, 5.5), 1)
            rmse = round(random.uniform(36.0, 58.0), 1)
            velocity_variability = round(random.uniform(1.0, 1.8), 2)
            
            # Modality 3: Finger Tapping
            mean_cadence = round(random.uniform(3.0, 4.2), 2)
            cv_pct = round(random.uniform(13.0, 20.0), 1)
            fatigue_slope = round(random.uniform(-0.040, -0.018), 4)
            
            # Modality 4: Postural Steadiness
            rms_intensity = round(random.uniform(0.05, 0.09), 4)
            postural_peak_hz = round(random.uniform(3.5, 5.5), 1)
            band_power_ratio = round(random.uniform(0.18, 0.35), 3)
            
            # Modality 5: MDS Bayesian
            prior_odds = 0.015 if age < 70 else 0.03
            total_lr = round(random.uniform(12.0, 45.0), 2)
            post_test_prob = round(min(99.9, (prior_odds * total_lr) * 100), 2)
            
        elif cohort == "Early-Stage PD":
            age = random.randint(58, 85)
            risk_score = random.randint(65, 82)
            health_score = 100 - risk_score + random.randint(-3, 3)
            status = "Probable Parkinsonian Pattern"
            levodopa_state = random.choice(["OFF", "ON"])
            
            # Step 1: Video AI
            blink_rate_bpm = random.randint(8, 12)
            hypomimia_grade = 2
            visual_tremor_power_db = round(random.uniform(21.1, 27.5), 1)
            tremor_grade = 2
            
            # Modality 1: Voice
            jitter_pct = round(random.uniform(1.3, 2.2), 2)
            shimmer_pct = round(random.uniform(4.2, 7.0), 2)
            hnr_db = round(random.uniform(13.0, 17.5), 1)
            
            # Modality 2: Spiral
            power_ratio_4_8hz = round(random.uniform(0.40, 0.65), 3)
            peak_freq_hz = round(random.uniform(4.5, 6.2), 1)
            rmse = round(random.uniform(55.0, 95.0), 1)
            velocity_variability = round(random.uniform(1.6, 2.8), 2)
            
            # Modality 3: Finger Tapping
            mean_cadence = round(random.uniform(2.2, 3.2), 2)
            cv_pct = round(random.uniform(18.0, 32.0), 1)
            fatigue_slope = round(random.uniform(-0.075, -0.035), 4)
            
            # Modality 4: Postural Steadiness
            rms_intensity = round(random.uniform(0.08, 0.16), 4)
            postural_peak_hz = round(random.uniform(4.2, 6.0), 1)
            band_power_ratio = round(random.uniform(0.32, 0.58), 3)
            
            # Modality 5: MDS Bayesian
            prior_odds = 0.03
            total_lr = round(random.uniform(50.0, 180.0), 2)
            post_test_prob = round(min(99.9, (prior_odds * total_lr) * 100), 2)
            
        else: # Moderate PD
            age = random.randint(62, 88)
            risk_score = random.randint(85, 98)
            health_score = 100 - risk_score + random.randint(-2, 2)
            status = "Advanced Parkinsonian Signature"
            levodopa_state = random.choice(["OFF", "ON"])
            
            # Step 1: Video AI
            blink_rate_bpm = random.randint(4, 8)
            hypomimia_grade = 3
            visual_tremor_power_db = round(random.uniform(27.6, 38.0), 1)
            tremor_grade = 3
            
            # Modality 1: Voice
            jitter_pct = round(random.uniform(2.0, 3.8), 2)
            shimmer_pct = round(random.uniform(6.5, 12.0), 2)
            hnr_db = round(random.uniform(8.0, 13.5), 1)
            
            # Modality 2: Spiral
            power_ratio_4_8hz = round(random.uniform(0.60, 0.88), 3)
            peak_freq_hz = round(random.uniform(4.8, 6.5), 1)
            rmse = round(random.uniform(90.0, 160.0), 1)
            velocity_variability = round(random.uniform(2.5, 4.5), 2)
            
            # Modality 3: Finger Tapping
            mean_cadence = round(random.uniform(1.2, 2.4), 2)
            cv_pct = round(random.uniform(30.0, 55.0), 1)
            fatigue_slope = round(random.uniform(-0.140, -0.070), 4)
            
            # Modality 4: Postural Steadiness
            rms_intensity = round(random.uniform(0.15, 0.38), 4)
            postural_peak_hz = round(random.uniform(4.5, 6.2), 1)
            band_power_ratio = round(random.uniform(0.55, 0.85), 3)
            
            # Modality 5: MDS Bayesian
            prior_odds = 0.03
            total_lr = round(random.uniform(200.0, 850.0), 2)
            post_test_prob = round(min(99.9, (prior_odds * total_lr) * 100), 2)

        record = {
            "patient_id": patient_id,
            "cohort_label": cohort,
            "age_years": age,
            "diagnostic_status": status,
            "parkinsons_risk_score": risk_score,
            "health_steadiness_score": max(0, min(100, health_score)),
            "screening_levodopa_state": levodopa_state,
            "video_blink_rate_bpm": blink_rate_bpm,
            "video_hypomimia_grade": hypomimia_grade,
            "video_visual_tremor_power_db": visual_tremor_power_db,
            "video_tremor_grade": tremor_grade,
            "voice_jitter_pct": jitter_pct,
            "voice_shimmer_pct": shimmer_pct,
            "voice_hnr_db": hnr_db,
            "spiral_4_8hz_power_ratio": power_ratio_4_8hz,
            "spiral_peak_freq_hz": peak_freq_hz,
            "spiral_rmse": rmse,
            "spiral_velocity_cv": velocity_variability,
            "tapping_mean_cadence_hz": mean_cadence,
            "tapping_iti_cv_pct": cv_pct,
            "tapping_fatigue_slope": fatigue_slope,
            "postural_rms_intensity_ms2": rms_intensity,
            "postural_peak_freq_hz": postural_peak_hz,
            "postural_band_power_ratio": band_power_ratio,
            "mds_baseline_prior_odds": prior_odds,
            "mds_total_likelihood_ratio": total_lr,
            "mds_post_test_prob_pct": post_test_prob
        }
        records.append(record)
        
    # Write CSV
    if records:
        keys = records[0].keys()
        with open(csv_path, "w", newline="", encoding="utf-8") as f:
            writer = csv.DictWriter(f, fieldnames=keys)
            writer.writeheader()
            writer.writerows(records)
            
    # Write JSON
    with open(json_path, "w", encoding="utf-8") as f:
        json.dump({"dataset_name": "Tremor Vision Multi-Modal Parkinson's Benchmark", "record_count": len(records), "data": records}, f, indent=2)
        
    print(f"Successfully generated {len(records)} multi-modal patient records in {csv_path} and {json_path}!")

if __name__ == "__main__":
    generate_multimodal_dataset(500)
