
function PipelineStageTimeline({ logs = [], status = "idle" }) {
  const stages = [
    {
      name: "Extract",
      description: "Reading and extracting CSV data"
    },
    {
      name: "Transform",
      description: "Applying data transformations"
    },
    {
      name: "Data Quality",
      description: "Checking missing values and duplicates"
    },
    {
      name: "Load",
      description: "Loading processed data into SQLite"
    }
  ];

  function getStageStatus(stageName) {
    if (status === "running") {
      return "pending";
    }

    const failureLog = logs.find((log) =>
      log.includes("FAILURE STAGE:")
    );

    if (failureLog) {
      const failedStage = failureLog.split(":").slice(1).join(":").trim();

      if (failedStage === stageName) {
        return "failed";
      }

      const stageIndex = stages.findIndex(
        (stage) => stage.name === stageName
      );

      const failedIndex = stages.findIndex(
        (stage) => stage.name === failedStage
      );

      if (stageIndex < failedIndex) {
        return "completed";
      }

      return "pending";
    }

    if (status === "success") {
      return "completed";
    }

    return "pending";
  }

  function getStyles(stageStatus) {
    if (stageStatus === "completed") {
      return {
        circle: "bg-green-100 text-green-700 border-green-300",
        text: "text-green-700",
        line: "bg-green-400",
        label: "Completed"
      };
    }

    if (stageStatus === "failed") {
      return {
        circle: "bg-red-100 text-red-700 border-red-300",
        text: "text-red-700",
        line: "bg-red-300",
        label: "Failed"
      };
    }

    return {
      circle: "bg-slate-100 text-slate-500 border-slate-300",
      text: "text-slate-500",
      line: "bg-slate-200",
      label: "Pending"
    };
  }

  return (
    <div className="mt-6 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <h3 className="text-lg font-semibold text-slate-800">
        ETL Pipeline Stages
      </h3>

      <p className="mt-1 text-sm text-slate-500">
        Track the progress of each stage of your data pipeline.
      </p>

      <div className="mt-6 space-y-5">
        {stages.map((stage, index) => {
          const stageStatus = getStageStatus(stage.name);
          const styles = getStyles(stageStatus);

          return (
            <div key={stage.name} className="flex gap-4">
              <div className="flex flex-col items-center">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-full border ${styles.circle}`}
                >
                  {stageStatus === "completed" ? (
                    <span className="font-bold">✓</span>
                  ) : stageStatus === "failed" ? (
                    <span className="font-bold">!</span>
                  ) : (
                    <span className="font-semibold">
                      {index + 1}
                    </span>
                  )}
                </div>

                {index !== stages.length - 1 && (
                  <div className={`mt-2 h-8 w-1 rounded ${styles.line}`} />
                )}
              </div>

              <div className="flex-1 pb-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className={`font-semibold ${styles.text}`}>
                    {stage.name}
                  </h4>

                  <span
                    className={`text-xs font-medium ${styles.text}`}
                  >
                    {styles.label}
                  </span>
                </div>

                <p className="mt-1 text-sm text-slate-500">
                  {stage.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default PipelineStageTimeline;
