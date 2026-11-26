const supabase = require("../lib/supabase");

// 입력값 검증
function isValidField(key, value) {
  if (key === "title" || key === "venue") {
    return typeof value === "string" && value.trim().length > 0;
  }

  if (key === "starts_at") {
    return typeof value === "string" && !Number.isNaN(Date.parse(value));
  }

  if (key === "price") {
    return Number.isInteger(value) && value >= 0;
  }

  return false;
}

// ID 검증
function isValidId(id) {
  return /^[1-9]\d*$/.test(id) && Number.isSafeInteger(Number(id));
}

// 과제 1. 공연 목록 조회
async function getPerformances(req, res, next) {
  try {
    const { data, error } = await supabase
      .from("performances")
      .select("*")
      .order("id", { ascending: true });

    if (error) throw error;

    return res.json(data);
  } catch (error) {
    next(error);
  }
}

// 과제 2. 공연 등록
async function createPerformance(req, res, next) {
  try {
    const { title, venue, starts_at, price } = req.body || {};
    const performance = { title, venue, starts_at, price };

    for (const [key, value] of Object.entries(performance)) {
      if (!isValidField(key, value)) {
        return res.status(400).json({
          error: `${key} 입력값을 확인해 주세요.`,
        });
      }
    }

    const { data, error } = await supabase
      .from("performances")
      .insert(performance)
      .select()
      .single();

    if (error) throw error;

    return res.status(201).json({
      message: "공연 등록 완료",
      performance: data,
    });
  } catch (error) {
    next(error);
  }
}

// 과제 3. 공연 수정
async function updatePerformance(req, res, next) {
  try {
    const { id } = req.params;

    if (!isValidId(id)) {
      return res.status(400).json({
        error: "올바른 공연 ID를 입력해 주세요.",
      });
    }

    const updates = req.body || {};
    const entries = Object.entries(updates);

    if (entries.length === 0) {
      return res.status(400).json({
        error: "수정할 정보를 입력해 주세요.",
      });
    }

    for (const [key, value] of entries) {
      if (!isValidField(key, value)) {
        return res.status(400).json({
          error: `${key} 항목을 수정할 수 없거나 입력값이 잘못되었습니다.`,
        });
      }
    }

    const { data, error } = await supabase
      .from("performances")
      .update(updates)
      .eq("id", id)
      .select()
      .maybeSingle();

    if (error) throw error;

    if (!data) {
      return res.status(404).json({
        error: "공연을 찾을 수 없습니다.",
      });
    }

    return res.json({
      message: "공연 수정 완료",
      performance: data,
    });
  } catch (error) {
    next(error);
  }
}

// 과제 4. 공연 삭제
async function deletePerformance(req, res, next) {
  try {
    const { id } = req.params;

    if (!isValidId(id)) {
      return res.status(400).json({
        error: "올바른 공연 ID를 입력해 주세요.",
      });
    }

    const { data, error } = await supabase
      .from("performances")
      .delete()
      .eq("id", id)
      .select()
      .maybeSingle();

    if (error) throw error;

    if (!data) {
      return res.status(404).json({
        error: "공연을 찾을 수 없습니다.",
      });
    }

    return res.json({
      message: "공연 삭제 완료",
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getPerformances,
  createPerformance,
  updatePerformance,
  deletePerformance,
};
